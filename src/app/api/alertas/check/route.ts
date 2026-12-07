import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/server';
import { asignarFormacionPorAlerta } from '@/lib/nexa/asignar-formacion-por-alerta';
import { enviarEmail } from '@/lib/email/resend';
import { proximoCorte, etiquetaPeriodo, periodoDeFecha } from '@/lib/dotacion/normativa';
import { formatearFecha, hoyISO } from '@/lib/utils';

const DIAS_AVISO_CORTE_DOTACION = 15;

/**
 * Job programado (Vercel Cron o llamado manualmente) que:
 *  1. Marca como "vencida" cualquier alerta cuya fecha_objetivo ya pasó y
 *     sigue en estado pendiente/notificada sin resolver.
 *  2. Encola notificaciones (email) para las alertas dentro de su ventana
 *     de dias_anticipacion que aún no se han notificado.
 *
 * Configurar en vercel.json:
 *   { "crons": [{ "path": "/api/alertas/check", "schedule": "0 8 * * *" }] }
 *
 * Protegido con CRON_SECRET para que no cualquiera pueda invocarlo.
 */
export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }

  const supabase = createAdminClient();
  const hoy = hoyISO();

  // 1. Vencer alertas pasadas
  const { data: vencidas } = await supabase
    .from('alertas')
    .update({ estado: 'vencida' })
    .lt('fecha_objetivo', hoy)
    .in('estado', ['pendiente', 'notificada'])
    .select('id');

  // 2. Detectar alertas dentro de su ventana de anticipación, aún no notificadas
  const { data: proximas } = await supabase
    .from('v_alertas_proximas')
    .select('id, colaborador_id, titulo, tipo, fecha_objetivo')
    .eq('estado', 'pendiente');

  let notificacionesCreadas = 0;
  let correosEnviados = 0;
  let cursosAsignados = 0;
  for (const alerta of proximas ?? []) {
    if (!alerta.id || !alerta.colaborador_id) continue;

    const { data: colaborador } = await supabase
      .from('colaboradores')
      .select('usuario_id, usuario:usuario_id(email)')
      .eq('id', alerta.colaborador_id)
      .maybeSingle();

    if (colaborador?.usuario_id) {
      const asunto = `Recordatorio: ${alerta.titulo}`;
      const cuerpo = `Tienes una fecha próxima (${alerta.fecha_objetivo ? formatearFecha(alerta.fecha_objetivo) : 'sin fecha'}): ${alerta.titulo}.`;
      const emailDestino = (colaborador.usuario as any)?.email as string | undefined;

      const envio = emailDestino
        ? await enviarEmail({
            to: emailDestino,
            subject: asunto,
            html: `<p>${cuerpo}</p><p style="color:#6b7280;font-size:12px">Espiral de Crecimiento — Flow, Nexus y Visión</p>`,
          })
        : { ok: false as const, motivo: 'sin correo registrado' };

      await supabase.from('notificaciones').insert({
        destinatario_usuario_id: colaborador.usuario_id,
        alerta_id: alerta.id,
        canal: 'email',
        asunto,
        cuerpo,
        enviado: envio.ok,
        enviado_en: envio.ok ? new Date().toISOString() : null,
      });
      notificacionesCreadas++;
      if (envio.ok) correosEnviados++;
    }

    await supabase.from('alertas').update({ estado: 'notificada' }).eq('id', alerta.id);

    // Puente automático Círculo → Nexa: si la alerta es de un tipo que
    // dispara formación (SST, vencimientos), asigna de una vez los cursos
    // de esa categoría que tenga configurados el cargo de la persona.
    const resultado = await asignarFormacionPorAlerta(alerta.id);
    if (resultado.ok && resultado.accion === 'curso_asignado') {
      cursosAsignados += resultado.cursosAsignados ?? 0;
    }
  }

  // 3. Aviso anticipado a Talento Humano antes de cada corte obligatorio de dotación.
  // Se crea una sola alerta por empresa y corte (sin colaborador) y se notifica a los admin_th.
  let avisosCorteCreados = 0;
  const { data: empresas } = await supabase.from('empresas').select('id');
  for (const empresa of empresas ?? []) {
    const corte = proximoCorte(hoy);
    const diasHastaCorte = Math.round((new Date(corte).getTime() - new Date(hoy).getTime()) / 86400000);
    if (diasHastaCorte > DIAS_AVISO_CORTE_DOTACION) continue;

    const { anio, corte: nombreCorte } = periodoDeFecha(corte);
    const etiqueta = etiquetaPeriodo(anio, nombreCorte);

    const { data: existente } = await supabase
      .from('alertas')
      .select('id')
      .eq('empresa_id', empresa.id)
      .eq('tipo', 'dotacion_corte')
      .eq('fecha_objetivo', corte)
      .maybeSingle();
    if (existente) continue;

    const { data: alerta } = await supabase
      .from('alertas')
      .insert({
        empresa_id: empresa.id,
        tipo: 'dotacion_corte',
        severidad: 'atencion',
        titulo: `Corte de dotación ${etiqueta}`,
        descripcion: `Faltan ${diasHastaCorte} días para el corte obligatorio de dotación (${formatearFecha(corte)}). Revisa el seguimiento por persona y el catálogo antes de la fecha.`,
        fecha_objetivo: corte,
        dias_anticipacion: DIAS_AVISO_CORTE_DOTACION,
        estado: 'notificada',
      })
      .select('id')
      .single();
    if (!alerta) continue;
    avisosCorteCreados++;

    const { data: talentoHumano } = await supabase
      .from('perfiles_usuario')
      .select('id, email')
      .eq('empresa_id', empresa.id)
      .eq('rol', 'admin_th')
      .eq('activo', true);

    for (const th of talentoHumano ?? []) {
      const asunto = `Corte de dotación ${etiqueta}`;
      const cuerpo = `Faltan ${diasHastaCorte} días para el corte obligatorio de dotación (${formatearFecha(corte)}).`;
      const envio = th.email
        ? await enviarEmail({
            to: th.email,
            subject: asunto,
            html: `<p>${cuerpo}</p><p style="color:#6b7280;font-size:12px">Espiral de Crecimiento — Flow, Nexus y Visión</p>`,
          })
        : { ok: false as const, motivo: 'sin correo registrado' };

      await supabase.from('notificaciones').insert({
        destinatario_usuario_id: th.id,
        alerta_id: alerta.id,
        canal: 'email',
        asunto,
        cuerpo,
        enviado: envio.ok,
        enviado_en: envio.ok ? new Date().toISOString() : null,
      });
      if (envio.ok) correosEnviados++;
    }
  }

  // 4. Período de prueba por terminar (informe de Luisa 4.4): quien está por cumplir (o ya cumplió) sus 2 primeros meses y
  // sigue sin confirmarse recibe una alerta de «evaluar antes de confirmar». Una sola alerta por persona.
  let avisosPruebaCreados = 0;
  const desdeIngreso = new Date(hoy);
  desdeIngreso.setMonth(desdeIngreso.getMonth() - 3);
  const hastaIngreso = new Date(hoy);
  hastaIngreso.setMonth(hastaIngreso.getMonth() - 2);
  hastaIngreso.setDate(hastaIngreso.getDate() + 15);
  const { data: enPrueba } = await supabase
    .from('colaboradores')
    .select('id, empresa_id, nombre_completo, fecha_ingreso')
    .in('estado', ['activo', 'periodo_prueba'])
    .eq('es_externo', false)
    .gte('fecha_ingreso', desdeIngreso.toISOString().slice(0, 10))
    .lte('fecha_ingreso', hastaIngreso.toISOString().slice(0, 10));
  for (const c of (enPrueba ?? []) as any[]) {
    const { data: yaHay } = await supabase
      .from('alertas')
      .select('id')
      .eq('colaborador_id', c.id)
      .eq('tipo', 'periodo_prueba_fin')
      .like('titulo', 'Evaluar el período de prueba%')
      .limit(1);
    if (yaHay && yaHay.length > 0) continue;
    const fin = new Date(c.fecha_ingreso);
    fin.setMonth(fin.getMonth() + 2);
    const { error: errPrueba } = await supabase.from('alertas').insert({
      empresa_id: c.empresa_id,
      colaborador_id: c.id,
      tipo: 'periodo_prueba_fin',
      severidad: 'atencion',
      titulo: `Evaluar el período de prueba de ${c.nombre_completo} antes de confirmar`,
      descripcion: 'Está por terminar (o ya terminó) su período de prueba: revisa su desempeño y decide la confirmación de la vinculación.',
      fecha_objetivo: fin.toISOString().slice(0, 10),
      dias_anticipacion: 15,
      estado: 'pendiente',
    });
    if (!errPrueba) avisosPruebaCreados++;
  }

  return NextResponse.json({
    ok: true,
    alertas_vencidas: vencidas?.length ?? 0,
    notificaciones_creadas: notificacionesCreadas,
    correos_enviados: correosEnviados,
    cursos_asignados_automaticamente: cursosAsignados,
    avisos_corte_dotacion: avisosCorteCreados,
    avisos_periodo_prueba: avisosPruebaCreados,
  });
}
