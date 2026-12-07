import Link from 'next/link';
import { getPerfilActual } from '@/lib/supabase/get-perfil-actual';
import { createClient } from '@/lib/supabase/server';
import { StatCard } from '@/components/ui/stat-card';
import { AlertaSeveridadDot, AlertaTipoBadge } from '@/components/alertas/alerta-badge';
import { TareasPendientesEvaluacion, type TareaPendiente } from '@/components/espiral-crecimiento/tareas-pendientes-evaluacion';
import { formatearFecha, nombreParaSaludo } from '@/lib/utils';
import { Users, Target, ShieldAlert, TrendingUp, Bell, Compass, TrendingDown, Minus } from 'lucide-react';
import { obtenerInformeHistorico } from '@/app/(dashboard)/informes/historico/data';

/** Color de un índice de 1 a 5 con los mismos cortes que el semáforo de Dimensiones. */
function tonoIndice(v: number | null | undefined): 'flow' | 'alto' | 'medio' | 'bajo' {
  if (v == null || Number.isNaN(Number(v))) return 'flow';
  const n = Number(v);
  return n >= 4 ? 'alto' : n >= 3.5 ? 'medio' : 'bajo';
}

export default async function InicioPage() {
  const perfil = await getPerfilActual();
  if (!perfil) return null;

  const supabase = createClient();

  // Tareas de valoración (Hacer/Deber) pendientes de la persona logueada,
  // sin importar su rol en la app — cualquiera puede ser evaluador
  // (autoevaluación, líder, par, colaborador a cargo) según el organigrama.
  let tareasPendientes: TareaPendiente[] = [];
  if (perfil.colaborador_id) {
    const { data: tareasRaw } = await supabase
      .from('evaluacion_tareas')
      .select(
        `id, evaluacion_id, tipo_evaluador,
         evaluacion:evaluaciones!inner(colaborador:colaborador_evaluado_id(nombre_completo), ciclo:ciclos_evaluacion(nombre))`
      )
      .eq('evaluador_colaborador_id', perfil.colaborador_id)
      .eq('completada', false);

    tareasPendientes = ((tareasRaw ?? []) as any[]).map((t) => ({
      evaluacionId: t.evaluacion_id,
      tipoEvaluador: t.tipo_evaluador,
      colaboradorEvaluado: t.evaluacion?.colaborador?.nombre_completo ?? '—',
      cicloNombre: t.evaluacion?.ciclo?.nombre ?? '—',
    }));
  }

  // Acuerdos de crecimiento que la persona todavía no ha firmado: sin este aviso no tenía cómo enterarse.
  let acuerdosPorFirmar: string[] = [];
  if (perfil.colaborador_id) {
    const { data } = await supabase
      .from('acuerdos_crecimiento')
      .select('evaluacion_id, compromisos_colaborador, compromisos_empresa, evaluacion:evaluaciones!inner(colaborador_evaluado_id)')
      .eq('firmado_colaborador', false)
      .eq('evaluacion.colaborador_evaluado_id', perfil.colaborador_id);
    acuerdosPorFirmar = ((data ?? []) as any[])
      .filter((a) => a.compromisos_colaborador || a.compromisos_empresa)
      .map((a) => a.evaluacion_id as string);
  }

  const avisoAcuerdo = acuerdosPorFirmar[0] ? (
    <Link
      href={`/espiral-crecimiento/evaluaciones/${acuerdosPorFirmar[0]}/acuerdo`}
      className="flex items-center justify-between gap-3 rounded-xl border border-flow-300 bg-flow-50 px-4 py-3"
    >
      <span className="text-sm text-marmol-800">
        <span className="font-medium text-secundario">Tienes un Acuerdo de crecimiento por firmar.</span> Léelo y confírmalo.
      </span>
      <span className="text-sm font-medium text-flow-700 whitespace-nowrap">Abrir →</span>
    </Link>
  ) : null;

  // Objetivos que el líder propuso y la persona aún no ha respondido.
  let objetivosPorResponder: string[] = [];
  if (perfil.colaborador_id) {
    const { data } = await supabase
      .from('objetivos_ciclo')
      .select('evaluacion_id')
      .eq('colaborador_id', perfil.colaborador_id)
      .is('aceptado_en', null)
      .is('comentario_colaborador', null);
    objetivosPorResponder = ((data ?? []) as { evaluacion_id: string }[]).map((o) => o.evaluacion_id);
  }

  const avisoObjetivos = objetivosPorResponder[0] ? (
    <Link
      href={`/espiral-crecimiento/evaluaciones/${objetivosPorResponder[0]}/objetivos`}
      className="flex items-center justify-between gap-3 rounded-xl border border-flow-300 bg-flow-50 px-4 py-3"
    >
      <span className="text-sm text-marmol-800">
        <span className="font-medium text-secundario">
          {objetivosPorResponder.length === 1 ? 'Tienes un objetivo por aceptar.' : `Tienes ${objetivosPorResponder.length} objetivos por aceptar.`}
        </span>{' '}
        Revísalo y acéptalo, o pide conversarlo.
      </span>
      <span className="text-sm font-medium text-flow-700 whitespace-nowrap">Abrir →</span>
    </Link>
  ) : null;

  const { data: identidad } = await supabase
    .from('empresa_identidad')
    .select('proposito_superior')
    .eq('empresa_id', perfil.empresa_id)
    .maybeSingle();

  const tarjetaProposito = identidad?.proposito_superior ? (
    <div className="rounded-xl border border-secundario/15 bg-secundario/5 px-4 py-3 flex items-start gap-2.5">
      <Compass size={16} className="text-secundario mt-0.5 shrink-0" />
      <p className="text-sm text-marmol-700">
        <span className="font-medium text-secundario">Nuestro propósito: </span>
        {identidad.proposito_superior}
      </p>
    </div>
  ) : perfil.rol === 'admin_th' ? (
    <Link href="/administracion/identidad" className="block text-xs text-marmol-400 hover:text-flow-600 underline">
      Agrega el propósito superior de la empresa para que aparezca aquí
    </Link>
  ) : null;

  // ── Vista para Talento Humano y Gerencia: panorama completo de la empresa ──
  if (perfil.rol === 'admin_th' || perfil.rol === 'gerencia') {
    const { data: indicadores } = await supabase
      .from('v_indicadores_empresa')
      .select('*')
      .eq('empresa_id', perfil.empresa_id)
      .maybeSingle();

    const { count: enPruebaCount } = await supabase
      .from('colaboradores')
      .select('id', { count: 'exact', head: true })
      .eq('empresa_id', perfil.empresa_id)
      .eq('estado', 'periodo_prueba');
    const enPrueba = enPruebaCount ?? 0;

    const { filas: historico } = await obtenerInformeHistorico();
    const cicloActual = historico[historico.length - 1];
    const cicloAnterior = historico[historico.length - 2];

    const { data: alertasCriticas } = await supabase
      .from('v_alertas_proximas')
      .select('*')
      .eq('colaborador_empresa_id', perfil.empresa_id)
      .order('fecha_objetivo', { ascending: true })
      .limit(6);

    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-semibold text-secundario">
            Hola, {nombreParaSaludo(perfil.nombre_completo, perfil.nombre_preferido)}
          </h1>
          <p className="text-sm text-marmol-500 mt-1">
            Panorama general de Flow, Nexus y Visión — Espiral de Crecimiento 360°
          </p>
        </div>

        {tarjetaProposito}
        {avisoAcuerdo}{avisoObjetivos}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            label="Colaboradores activos"
            value={indicadores?.total_activos ?? '—'}
            icon={Users}
            hint={enPrueba > 0 ? `+ ${enPrueba} en período de prueba (no incluidos)` : 'Ninguno en período de prueba'}
            info="Personas con contrato confirmado y estado Activo. Quienes están en período de prueba se cuentan aparte (ver la nota debajo del número), porque su vínculo se puede terminar sin indemnización y requieren seguimiento diferenciado."
          />
          <StatCard
            label="Índice de Hacer (promedio)"
            value={indicadores?.promedio_hacer_empresa ?? '—'}
            icon={TrendingUp}
            tono={tonoIndice(indicadores?.promedio_hacer_empresa)}
            destacado={tonoIndice(indicadores?.promedio_hacer_empresa) === 'bajo'}
            info="Hacer = desempeño: qué tan bien cumple la persona sus funciones y objetivos, según el Encuentro de Crecimiento (evaluación de desempeño). Escala 1 a 5: cerca de 5 es un buen desempeño; por debajo de 3 señala brechas por atender."
          />
          <StatCard
            label="Índice de Deber (promedio)"
            value={indicadores?.promedio_deber_empresa ?? '—'}
            icon={TrendingUp}
            tono={tonoIndice(indicadores?.promedio_deber_empresa)}
            destacado={tonoIndice(indicadores?.promedio_deber_empresa) === 'bajo'}
            info="Deber = cumplimiento de normas, políticas y responsabilidades (SST, procedimientos, compromisos). Escala 1 a 5: un valor alto indica buen cumplimiento; uno bajo, riesgo de incumplimientos."
          />
          <StatCard
            label="Alertas críticas abiertas"
            value={indicadores?.alertas_criticas ?? 0}
            icon={ShieldAlert}
            info="Alertas de severidad crítica que siguen sin resolverse (vencimientos de contrato, exámenes, certificaciones, etc.). Lo esperado es 0."
            tono={((indicadores?.alertas_criticas as number) ?? 0) > 0 ? 'bajo' : 'alto'}
            destacado={((indicadores?.alertas_criticas as number) ?? 0) > 0}
          />
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <StatCard
            label="Cumplimiento Saber (promedio)"
            value={indicadores?.promedio_saber_empresa ? `${indicadores.promedio_saber_empresa}%` : '—'}
            info="Saber = conocimiento: % de los requisitos del cargo (formación, experiencia, habilidades) que la hoja de vida de la persona cumple. 100% es cumplir todo; un valor bajo indica necesidad de formación."
          />
          <StatCard
            label="Con Guía y desempeño sin alerta"
            value={indicadores?.pct_alineacion_talento_rol ? `${indicadores.pct_alineacion_talento_rol}%` : '—'}
            hint="% de quienes tienen Guía y no están en semáforo bajo de Hacer"
            info="De las personas que ya aplicaron la Guía del Flow y tienen evaluación, qué porcentaje no está en semáforo bajo de Hacer. No mide el Ser ni lo califica (el Ser se describe, no tiene nota): solo cruza tener la Guía con un desempeño sin alerta. Bajo: revisar a quién acompañar."
          />
          <StatCard
            label="En proceso de salida"
            value={indicadores?.en_proceso_salida ?? 0}
            info="Colaboradores con la salida ya iniciada (renuncia, terminación, etc.) que todavía no han dejado la empresa."
          />
        </div>

        {cicloActual && (
          <div className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-base font-semibold text-secundario flex items-center gap-2">
                <TrendingUp size={16} /> Comparativo: ciclo actual vs. anterior
              </h2>
              <Link href="/informes/historico" className="text-xs text-flow-600 hover:underline">
                Ver histórico completo
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center justify-between border-b border-marmol-100 pb-2 sm:border-b-0 sm:border-r sm:pr-4">
                <div>
                  <p className="text-xs text-marmol-500">Hacer — {cicloActual.cicloNombre}</p>
                  <p className="text-xl font-display font-semibold text-secundario">{cicloActual.promedioHacer ?? '—'}</p>
                </div>
                {cicloAnterior && cicloActual.promedioHacer != null && cicloAnterior.promedioHacer != null ? (
                  (() => {
                    const dif = Math.round((cicloActual.promedioHacer - cicloAnterior.promedioHacer) * 100) / 100;
                    if (dif > 0) return <span className="text-alto text-xs flex items-center gap-0.5"><TrendingUp size={12} /> +{dif}</span>;
                    if (dif < 0) return <span className="text-bajo text-xs flex items-center gap-0.5"><TrendingDown size={12} /> {dif}</span>;
                    return <span className="text-marmol-400 text-xs flex items-center gap-0.5"><Minus size={12} /> sin cambio</span>;
                  })()
                ) : (
                  <span className="text-marmol-400 text-xs text-right">
                    {!cicloAnterior
                      ? 'sin ciclo anterior'
                      : cicloActual.promedioHacer == null
                        ? `aún sin valoraciones enviadas · anterior: ${cicloAnterior.promedioHacer ?? '—'}`
                        : 'el ciclo anterior no tiene dato'}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between pl-0 sm:pl-4">
                <div>
                  <p className="text-xs text-marmol-500">Deber — {cicloActual.cicloNombre}</p>
                  <p className="text-xl font-display font-semibold text-secundario">{cicloActual.promedioDeber ?? '—'}</p>
                </div>
                {cicloAnterior && cicloActual.promedioDeber != null && cicloAnterior.promedioDeber != null ? (
                  (() => {
                    const dif = Math.round((cicloActual.promedioDeber - cicloAnterior.promedioDeber) * 100) / 100;
                    if (dif > 0) return <span className="text-alto text-xs flex items-center gap-0.5"><TrendingUp size={12} /> +{dif}</span>;
                    if (dif < 0) return <span className="text-bajo text-xs flex items-center gap-0.5"><TrendingDown size={12} /> {dif}</span>;
                    return <span className="text-marmol-400 text-xs flex items-center gap-0.5"><Minus size={12} /> sin cambio</span>;
                  })()
                ) : (
                  <span className="text-marmol-400 text-xs text-right">
                    {!cicloAnterior
                      ? 'sin ciclo anterior'
                      : cicloActual.promedioDeber == null
                        ? `aún sin valoraciones enviadas · anterior: ${cicloAnterior.promedioDeber ?? '—'}`
                        : 'el ciclo anterior no tiene dato'}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-base font-semibold text-secundario flex items-center gap-2">
              <Bell size={16} /> Próximas alertas
            </h2>
            <Link href="/alertas" className="text-xs text-flow-600 hover:underline">
              Ver todas
            </Link>
          </div>
          {!alertasCriticas || alertasCriticas.length === 0 ? (
            <p className="text-sm text-marmol-400">No hay alertas próximas por ahora.</p>
          ) : (
            <div className="space-y-2">
              {alertasCriticas.map((a) => (
                <div key={a.id as string} className="flex items-center gap-3 py-2 border-b border-marmol-100 last:border-0">
                  <AlertaSeveridadDot severidad={a.severidad as 'info' | 'atencion' | 'critica'} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-marmol-800 truncate">{a.titulo as string}</p>
                    <p className="text-xs text-marmol-400">{a.colaborador_nombre as string}</p>
                  </div>
                  <AlertaTipoBadge tipo={a.tipo as string} />
                  <span className="text-xs text-marmol-400 w-24 text-right">
                    {formatearFecha(a.fecha_objetivo as string)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <TareasPendientesEvaluacion tareas={tareasPendientes} />
      </div>
    );
  }

  // ── Vista para Líder: su equipo ─────────────────────────────────────────
  if (perfil.rol === 'lider') {
    const { data: equipo } = await supabase
      .from('v_indicadores_equipo')
      .select('*')
      .eq('lider_id', perfil.colaborador_id ?? '')
      .maybeSingle();

    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-semibold text-secundario">
            Hola, {nombreParaSaludo(perfil.nombre_completo, perfil.nombre_preferido)}
          </h1>
          <p className="text-sm text-marmol-500 mt-1">Resumen de tu equipo</p>
        </div>

        {tarjetaProposito}
        {avisoAcuerdo}{avisoObjetivos}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Tamaño del equipo" value={equipo?.tamano_equipo ?? 0} icon={Users} />
          <StatCard label="Hacer (promedio equipo)" value={equipo?.promedio_hacer ?? '—'} tono="flow" />
          <StatCard label="Deber (promedio equipo)" value={equipo?.promedio_deber ?? '—'} tono="flow" />
          <StatCard
            label="PDI pendientes"
            value={equipo?.pdi_pendientes ?? 0}
            icon={Target}
            tono={((equipo?.pdi_pendientes as number) ?? 0) > 0 ? 'medio' : 'alto'}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <Link href="/espiral-crecimiento/colaboradores" className="card p-5 hover:border-flow-300 transition">
            <h3 className="font-display font-semibold text-secundario mb-1">Mi equipo</h3>
            <p className="text-sm text-marmol-500">Ver fichas, Encuentros de Crecimiento y Guía del Flow de cada persona.</p>
          </Link>
          <Link href="/espiral-crecimiento/pdi" className="card p-5 hover:border-flow-300 transition">
            <h3 className="font-display font-semibold text-secundario mb-1">Planes de Desarrollo</h3>
            <p className="text-sm text-marmol-500">Seguimiento a los compromisos de cada colaborador.</p>
          </Link>
        </div>

        <TareasPendientesEvaluacion tareas={tareasPendientes} />
      </div>
    );
  }

  // ── Vista para Auditor externo: solo evidencia de auditoría ─────────────
  if (perfil.rol === 'auditor_externo') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-semibold text-secundario">
            Hola, {nombreParaSaludo(perfil.nombre_completo, perfil.nombre_preferido)}
          </h1>
          <p className="text-sm text-marmol-500 mt-1">Acceso de solo lectura a evidencia de auditoría</p>
        </div>

        <Link href="/informes/evidencia-auditoria" className="card p-5 hover:border-flow-300 transition block max-w-md">
          <h3 className="font-display font-semibold text-secundario mb-1">Evidencia de auditoría</h3>
          <p className="text-sm text-marmol-500">
            Certificaciones SST, checklist de cumplimiento y matriz de riesgos (ISO 9001, SARLAFT/SAGRILAFT).
          </p>
        </Link>
      </div>
    );
  }

  // ── Vista para Colaborador: su propio resumen ───────────────────────────
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-secundario">
          Hola, {nombreParaSaludo(perfil.nombre_completo, perfil.nombre_preferido)}
        </h1>
        <p className="text-sm text-marmol-500 mt-1">Este es tu espacio de crecimiento</p>
      </div>

      {tarjetaProposito}
      {avisoAcuerdo}{avisoObjetivos}

      <div className="grid md:grid-cols-3 gap-4">
        <Link href="/mi-perfil" className="card p-5 hover:border-flow-300 transition">
          <h3 className="font-display font-semibold text-secundario mb-1">Mi Perfil</h3>
          <p className="text-sm text-marmol-500">Tu ficha, resultados y Guía del Flow.</p>
        </Link>
        <Link href="/espiral-crecimiento/pdi" className="card p-5 hover:border-flow-300 transition">
          <h3 className="font-display font-semibold text-secundario mb-1">Mi Plan de Desarrollo</h3>
          <p className="text-sm text-marmol-500">Tus compromisos y su avance.</p>
        </Link>
        <Link href="/nexa/formacion" className="card p-5 hover:border-flow-300 transition">
          <h3 className="font-display font-semibold text-secundario mb-1">Formación</h3>
          <p className="text-sm text-marmol-500">Tus cursos asignados y de SST.</p>
        </Link>
      </div>

      <TareasPendientesEvaluacion tareas={tareasPendientes} />
    </div>
  );
}
