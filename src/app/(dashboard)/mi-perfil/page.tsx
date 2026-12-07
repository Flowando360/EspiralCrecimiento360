import { VincularMiFicha } from '@/components/espiral-crecimiento/vincular-mi-ficha';
import Link from 'next/link';
import { getPerfilActual } from '@/lib/supabase/get-perfil-actual';
import { createClient, createAdminClient } from '@/lib/supabase/server';
import { obtenerUrlFirmadaDocumentoColaborador } from '@/lib/supabase/storage';
import { SemaforoBadge } from '@/components/espiral-crecimiento/semaforo-badge';
import { formatearFecha } from '@/lib/utils';
import { TextoInforme } from '@/components/ui/texto-informe';
import { EmptyState } from '@/components/ui/empty-state';
import { User, HeartPulse, Paperclip } from 'lucide-react';
import { FechasPersonalesForm } from '@/components/espiral-crecimiento/fechas-personales-form';
import { NombrePreferidoForm } from '@/components/espiral-crecimiento/nombre-preferido-form';
import { MisFechasEspeciales } from '@/components/espiral-crecimiento/mis-fechas-especiales';
import { ConfirmarRecibido } from '@/components/dotacion/confirmar-recibido';
import { sinPuntajes } from '@/lib/guia-flow/sin-puntajes';

const ETIQUETA_TIPO_INCAPACIDAD: Record<string, string> = {
  enfermedad_general: 'Enfermedad general',
  accidente_laboral: 'Accidente laboral',
  enfermedad_laboral: 'Enfermedad laboral',
  licencia_maternidad: 'Licencia de maternidad',
  licencia_paternidad: 'Licencia de paternidad',
  otra: 'Otra',
};

export default async function MiPerfilPage() {
  const perfil = await getPerfilActual();
  if (!perfil) return null;

  if (!perfil.colaborador_id) {
    // Talento Humano puede vincularse a sí misma sin depender de otro administrador.
    let fichasLibres: { id: string; nombre: string }[] = [];
    if (perfil.rol === 'admin_th') {
      const { data } = await createClient()
        .from('colaboradores')
        .select('id, nombre_completo')
        .eq('empresa_id', perfil.empresa_id)
        .eq('es_externo', false)
        .is('usuario_id', null)
        .order('nombre_completo');
      fichasLibres = ((data ?? []) as any[]).map((c) => ({ id: c.id, nombre: c.nombre_completo }));
    }
    return (
      <div className="space-y-6 max-w-3xl">
        <NombrePreferidoForm nombrePreferidoInicial={perfil.nombre_preferido} />
        {perfil.rol === 'admin_th' ? (
          <VincularMiFicha fichas={fichasLibres} />
        ) : (
          <EmptyState
            icon={User}
            titulo="Tu usuario aún no está vinculado a una ficha de colaborador"
            descripcion="Pide a Talento Humano que asocie tu cuenta a tu ficha en Administración → Usuarios."
          />
        )}
      </div>
    );
  }

  const supabase = createClient();

  const [{ data: colaborador }, { data: resultado }, { data: ser }, { data: saber }, { data: fechasPersonales }, { data: fechasEspeciales }] = await Promise.all([
    supabase
      .from('colaboradores')
      .select('nombre_completo, fecha_ingreso, cargo:cargos(nombre, proceso_area, objetivo_cargo), lider:lider_id(nombre_completo)')
      .eq('id', perfil.colaborador_id)
      .maybeSingle(),
    supabase
      .from('resultados_evaluacion')
      .select('indice_hacer, indice_deber, semaforo_hacer, semaforo_deber, evaluacion:evaluaciones!inner(id, colaborador_evaluado_id)')
      .eq('evaluacion.colaborador_evaluado_id', perfil.colaborador_id)
      .order('actualizado_en', { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase
      .from('guia_del_flow')
      .select('fecha_aplicacion, informe_colaborador')
      .eq('colaborador_id', perfil.colaborador_id)
      .order('fecha_aplicacion', { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase.from('v_saber_cumplimiento').select('*').eq('colaborador_id', perfil.colaborador_id).maybeSingle(),
    supabase
      .from('fechas_personales_colaborador')
      .select('fecha_matrimonio, fecha_baby_shower, en_embarazo, fecha_probable_parto')
      .eq('colaborador_id', perfil.colaborador_id)
      .maybeSingle(),
    supabase
      .from('fechas_especiales_colaborador')
      .select('id, descripcion, fecha')
      .eq('colaborador_id', perfil.colaborador_id)
      .order('fecha'),
  ]);

  const { data: serPromedio } = ser
    ? await supabase.from('v_ser_promedio').select('promedio_ser, total_aspectos_calificados').eq('colaborador_id', perfil.colaborador_id).maybeSingle()
    : { data: null };

  const { data: incapacidadesRaw } = await supabase
    .from('incapacidades_colaborador')
    .select('id, tipo, fecha_inicio, fecha_fin, dias, entidad_emisora, soporte_url')
    .eq('colaborador_id', perfil.colaborador_id)
    .order('fecha_inicio', { ascending: false });

  const incapacidades = await Promise.all(
    (incapacidadesRaw ?? []).map(async (i) => ({
      ...i,
      soporteUrl: await obtenerUrlFirmadaDocumentoColaborador(i.soporte_url),
    }))
  );

  // Dotación que el trabajador todavía debe confirmar como recibida.
  const { data: dotacionesPorConfirmar } = await supabase
    .from('dotacion_entregas')
    .select('id, nombre_elemento, talla, cantidad, fecha_entrega, fecha_vencimiento')
    .eq('colaborador_id', perfil.colaborador_id)
    .eq('firma_confirmada', false)
    .eq('estado', 'entregado')
    .order('fecha_entrega', { ascending: false });

  const cargo = colaborador?.cargo as any;
  let lider = colaborador?.lider as any;
  // Por privacidad el colaborador no puede leer la fila de su líder, pero sí debe saber quién es:
  // se consulta solo su nombre (el de SU líder directo, ya determinado por su propia ficha).
  if (!lider?.nombre_completo && perfil.colaborador_id) {
    const { data: propio } = await supabase.from('colaboradores').select('lider_id').eq('id', perfil.colaborador_id).maybeSingle();
    if (propio?.lider_id) {
      const { data: nombreLider } = await createAdminClient().from('colaboradores').select('nombre_completo').eq('id', propio.lider_id).maybeSingle();
      lider = nombreLider ?? lider;
    }
  }
  const evaluacionResultadoId = (resultado?.evaluacion as any)?.id as string | undefined;

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-display text-2xl font-semibold text-secundario">Mi Perfil</h1>
        <p className="text-sm text-marmol-500 mt-1">
          Tu ficha 360°: quién eres para la organización, tus resultados y tu formación.
        </p>
      </div>

      <div className="card p-6">
        <h2 className="font-display font-semibold text-secundario">{colaborador?.nombre_completo}</h2>
        <p className="text-sm text-marmol-500">
          {cargo?.nombre} · {cargo?.proceso_area}
        </p>
        <p className="text-xs text-marmol-400 mt-1">
          Ingreso: {colaborador ? formatearFecha(colaborador.fecha_ingreso) : '—'} · Líder:{' '}
          {lider?.nombre_completo ?? '—'}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <p className="text-xs text-marmol-500 mb-1">SER</p>
          <p className="text-sm text-marmol-700">{ser ? 'Guía del Flow completada' : 'Pendiente'}</p>
          {ser && <p className="text-xs text-marmol-400">Se describe, no se califica</p>}
        </div>
        <div className="card p-4">
          <p className="text-xs text-marmol-500 mb-1">SABER</p>
          <p className="text-lg font-display font-semibold">
            {saber?.porcentaje_cumplimiento != null ? `${saber.porcentaje_cumplimiento}%` : '—'}
          </p>
        </div>
        {evaluacionResultadoId ? (
          <>
            <Link href={`/espiral-crecimiento/evaluaciones/${evaluacionResultadoId}/resultado`} className="card p-4 hover:border-flow-300 transition">
              <p className="text-xs text-marmol-500 mb-1">HACER</p>
              <SemaforoBadge nivel={resultado?.semaforo_hacer as any} />
            </Link>
            <Link href={`/espiral-crecimiento/evaluaciones/${evaluacionResultadoId}/resultado`} className="card p-4 hover:border-flow-300 transition">
              <p className="text-xs text-marmol-500 mb-1">DEBER</p>
              <SemaforoBadge nivel={resultado?.semaforo_deber as any} />
            </Link>
          </>
        ) : (
          <>
            <div className="card p-4">
              <p className="text-xs text-marmol-500 mb-1">HACER</p>
              <SemaforoBadge nivel={resultado?.semaforo_hacer as any} />
            </div>
            <div className="card p-4">
              <p className="text-xs text-marmol-500 mb-1">DEBER</p>
              <SemaforoBadge nivel={resultado?.semaforo_deber as any} />
            </div>
          </>
        )}
      </div>

      {ser && (
        <div className="card p-5">
          <h3 className="font-display font-semibold text-secundario mb-2">Mi Guía del Flow</h3>
          {ser.informe_colaborador ? (
            <TextoInforme texto={sinPuntajes(ser.informe_colaborador)} className="text-sm text-marmol-700" />
          ) : (
            <p className="text-sm text-marmol-400">
              Ya completaste tu Guía del Flow — tu informe de desarrollo se está generando, revisa de nuevo en un
              rato. Tu Guía del Flow completa (el regalo íntimo de autoconocimiento) te llegó aparte, fuera de este
              sistema.
            </p>
          )}
        </div>
      )}

      {(dotacionesPorConfirmar ?? []).length > 0 && (
        <div className="card p-4 space-y-3">
          <div>
            <h2 className="font-display font-semibold text-secundario text-sm">Dotación por confirmar</h2>
            <p className="text-xs text-marmol-400 mt-0.5">Confirma que recibiste estos elementos en buenas condiciones.</p>
          </div>
          <div className="divide-y divide-marmol-100">
            {(dotacionesPorConfirmar ?? []).map((d) => (
              <div key={d.id} className="flex items-center justify-between gap-3 py-2.5 flex-wrap">
                <div>
                  <p className="text-sm font-medium text-marmol-800">
                    {d.nombre_elemento} {d.talla ? `— talla ${d.talla}` : ''} {d.cantidad > 1 ? `× ${d.cantidad}` : ''}
                  </p>
                  <p className="text-xs text-marmol-400">Entregado el {formatearFecha(d.fecha_entrega)}</p>
                </div>
                <ConfirmarRecibido entregaId={d.id} />
              </div>
            ))}
          </div>
        </div>
      )}

      <NombrePreferidoForm nombrePreferidoInicial={perfil.nombre_preferido} />

      <FechasPersonalesForm datosIniciales={fechasPersonales ?? null} />

      <MisFechasEspeciales itemsIniciales={fechasEspeciales ?? []} />

      {incapacidades.length > 0 && (
        <div className="card p-5">
          <h3 className="font-display font-semibold text-secundario mb-1 flex items-center gap-1.5">
            <HeartPulse size={16} /> Mis incapacidades
          </h3>
          <p className="text-xs text-marmol-400 mb-3">
            Las registra Talento Humano cuando recibe tu certificado. Si falta alguna, avísales.
          </p>
          <div className="space-y-2">
            {incapacidades.map((i) => (
              <div key={i.id} className="flex items-center justify-between border-b border-marmol-100 pb-2 last:border-0">
                <div>
                  <p className="text-sm font-medium text-marmol-800">{ETIQUETA_TIPO_INCAPACIDAD[i.tipo] ?? i.tipo}</p>
                  <p className="text-xs text-marmol-500">
                    {formatearFecha(i.fecha_inicio)} — {formatearFecha(i.fecha_fin)} · {i.dias} día{i.dias === 1 ? '' : 's'}
                    {i.entidad_emisora ? ` · ${i.entidad_emisora}` : ''}
                  </p>
                </div>
                {i.soporteUrl && (
                  <a href={i.soporteUrl} target="_blank" rel="noopener noreferrer" className="text-marmol-400 hover:text-flow-600" title="Ver soporte">
                    <Paperclip size={14} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
