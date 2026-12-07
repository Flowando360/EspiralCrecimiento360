import Link from 'next/link';
import { createClient, createAdminClient } from '@/lib/supabase/server';
import { getPerfilActual } from '@/lib/supabase/get-perfil-actual';
import { SemaforoBadge } from '@/components/espiral-crecimiento/semaforo-badge';
import { formatearFecha } from '@/lib/utils';
import { notFound, redirect } from 'next/navigation';
import { GraduationCap, Briefcase, Sparkles, ShieldCheck, Target, Clock, History, FolderLock, CalendarHeart, HeartPulse, Shirt, Pencil, Stethoscope } from 'lucide-react';
import { ETIQUETA_GENERO, type Genero } from '@/lib/colaboradores/genero';

const ACCION_TARJETA = 'inline-flex items-center gap-1 rounded-md border border-flow-200 bg-flow-50 px-2 py-0.5 text-xs font-medium text-flow-700';

export default async function FichaColaboradorPage({ params }: { params: { id: string } }) {
  const perfil = await getPerfilActual();
  if (!perfil) return null;

  const supabase = createClient();

  const { data: filaSede } = await supabase.from('colaboradores').select('sede_id').eq('id', params.id).maybeSingle();
  const { data: filaNombreSede } = filaSede?.sede_id ? await supabase.from('sedes').select('nombre').eq('id', filaSede.sede_id).maybeSingle() : { data: null };
  const nombreSede = filaNombreSede?.nombre as string | undefined;
  // La base solo devuelve el género a Talento Humano y a la propia persona.
  const { data: filaGenero } = await supabase.from('colaboradores_genero').select('genero').eq('colaborador_id', params.id).maybeSingle();
  const genero = filaGenero ? ETIQUETA_GENERO[filaGenero.genero as Genero] : undefined;

  const { data: colaborador } = await supabase
    .from('colaboradores')
    .select(
      `id, empresa_id, nombre_completo, email, telefono, fecha_ingreso, estado, tipo_contrato, lider_id, es_externo,
       cargo:cargos(id, nombre, proceso_area, objetivo_cargo, tiene_personal_a_cargo),
       lider:lider_id(id, nombre_completo)`
    )
    .eq('id', params.id)
    .maybeSingle();

  if (!colaborador || colaborador.empresa_id !== perfil.empresa_id) notFound();
  // Los externos tienen su propia pantalla (vínculo, seguimiento, documentos)
  if (colaborador.es_externo) redirect(`/espiral-crecimiento/externos/${params.id}`);

  // Misma regla que ya autoriza RLS en colaboradores: admin_th y gerencia
  // leen toda la empresa, líder solo su equipo directo, colaborador solo
  // a sí mismo.
  const puedeVer =
    perfil.rol === 'admin_th' ||
    perfil.rol === 'gerencia' ||
    (perfil.rol === 'lider' && (colaborador.lider_id === perfil.colaborador_id || colaborador.id === perfil.colaborador_id)) ||
    (perfil.rol === 'colaborador' && perfil.colaborador_id === colaborador.id);
  if (!puedeVer) notFound();

  // Manual de funciones del cargo (lo que se le asignó al colaborador): se muestra
  // en "Perfil de cargo" para que TH, el líder y la propia persona lo vean.
  const { data: funcionesCargo } = colaborador.cargo?.id
    ? await supabase
        .from('cargo_funciones_principales')
        .select('id, funcion, proceso, periodicidad')
        .eq('cargo_id', colaborador.cargo.id)
        .order('orden')
    : { data: [] as { id: string; funcion: string; proceso: string | null; periodicidad: string | null }[] };

  const accionTexto = perfil.rol === 'admin_th' || perfil.rol === 'lider' ? 'Diligenciar / editar' : 'Ver';

  // El historial (movimientos + entrevista de salida) es de manejo exclusivo
  // de Talento Humano y del líder directo — sin policy de RLS para gerencia
  // ni para el propio colaborador, así que tampoco se enlaza para ellos aquí.
  const puedeVerHistorial =
    perfil.rol === 'admin_th' || (perfil.rol === 'lider' && colaborador.lider_id === perfil.colaborador_id);

  // Documentos (hoja de vida, contrato, certificado laboral): solo Talento
  // Humano y el propio colaborador, ni siquiera el líder — el contrato trae
  // el salario.
  const puedeVerDocumentos = perfil.rol === 'admin_th' || (perfil.rol === 'colaborador' && perfil.colaborador_id === colaborador.id);

  // Incapacidades (dato de salud): mismo nivel que Documentos — admin_th y
  // el propio colaborador, sin el líder.
  const puedeVerIncapacidades = puedeVerDocumentos;

  // Fechas especiales (cumpleaños, día de la profesión, etc.): Talento
  // Humano y el líder directo las administran desde la ficha; el propio
  // colaborador las administra desde Mi Perfil, no desde aquí.
  const puedeVerFechasEspeciales =
    perfil.rol === 'admin_th' || (perfil.rol === 'lider' && colaborador.lider_id === perfil.colaborador_id);

  // Dotación: mismo criterio que hoja_vida_formacion (admin_th todo, líder de
  // su equipo, colaborador lo propio) — ver 0067_dotacion.sql.
  const puedeVerDotacion =
    perfil.rol === 'admin_th' ||
    (perfil.rol === 'lider' && colaborador.lider_id === perfil.colaborador_id) ||
    (perfil.rol === 'colaborador' && perfil.colaborador_id === colaborador.id);

  const [{ data: ultimoResultado }, { data: saber }, { data: ser }, { data: serPromedio }, { data: pdi }, { data: hojaVida }, { data: induccionItems }] =
    await Promise.all([
      supabase
        .from('resultados_evaluacion')
        .select('indice_hacer, indice_deber, semaforo_hacer, semaforo_deber, brecha_hacer, brecha_deber, actualizado_en, evaluacion:evaluaciones!inner(colaborador_evaluado_id)')
        .eq('evaluacion.colaborador_evaluado_id', params.id)
        .order('actualizado_en', { ascending: false })
        .limit(1)
        .maybeSingle(),
      supabase.from('v_saber_cumplimiento').select('*').eq('colaborador_id', params.id).maybeSingle(),
      supabase
        .from('guia_del_flow')
        .select('id')
        .eq('colaborador_id', params.id)
        .order('fecha_aplicacion', { ascending: false })
        .limit(1)
        .maybeSingle(),
      supabase.from('v_ser_promedio').select('promedio_ser, total_aspectos_calificados').eq('colaborador_id', params.id).maybeSingle(),
      supabase
        .from('planes_desarrollo')
        .select('*')
        .eq('colaborador_id', params.id)
        .order('created_at', { ascending: false }),
      supabase
        .from('hoja_vida_formacion')
        .select('*')
        .eq('colaborador_id', params.id)
        .order('fecha_inicio', { ascending: false }),
      supabase.from('colaborador_induccion_items').select('completado').eq('colaborador_id', params.id),
    ]);

  const cargo = colaborador.cargo as any;
  // Organigrama matricial: otros líderes (funcionales o de proyecto) de la persona. Solo se muestran los nombres.
  const { data: depsFuncionales } = await (supabase as any)
    .from('dependencias_funcionales')
    .select('detalle, lider:lider_funcional_id(nombre_completo)')
    .eq('colaborador_id', params.id);
  const lideresFuncionales = ((depsFuncionales ?? []) as any[])
    .map((d) => {
      const nombre = Array.isArray(d.lider) ? d.lider[0]?.nombre_completo : d.lider?.nombre_completo;
      return nombre ? (d.detalle ? `${nombre} (${d.detalle})` : nombre) : null;
    })
    .filter(Boolean) as string[];

  let lider = colaborador.lider as any;
  // El propio colaborador no puede leer la fila de su líder (privacidad), pero sí ver su nombre.
  if (!lider?.nombre_completo && colaborador.lider_id && perfil.rol === 'colaborador') {
    const { data: nombreLider } = await createAdminClient().from('colaboradores').select('id, nombre_completo').eq('id', colaborador.lider_id).maybeSingle();
    lider = nombreLider ?? lider;
  }
  const totalInduccion = induccionItems?.length ?? 0;
  const completadosInduccion = induccionItems?.filter((i) => i.completado).length ?? 0;
  const pctInduccion = totalInduccion > 0 ? Math.round((completadosInduccion / totalInduccion) * 100) : null;

  return (
    <div className="space-y-6">
      {/* Encabezado de la ficha */}
      <div className="card p-6 flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-full bg-flow-100 text-flow-700 flex items-center justify-center font-display text-lg font-semibold">
            {colaborador.nombre_completo
              .split(' ')
              .slice(0, 2)
              .map((n: string) => n[0])
              .join('')}
          </div>
          <div>
            <h1 className="font-display text-xl font-semibold text-secundario">
              {colaborador.nombre_completo}
            </h1>
            <p className="text-sm text-marmol-500">
              {cargo?.nombre} · {cargo?.proceso_area}
            </p>
            <p className="text-xs text-marmol-400 mt-1">
              Ingreso: {formatearFecha(colaborador.fecha_ingreso)} · Líder: {lider?.nombre_completo ?? '—'}{lideresFuncionales.length > 0 ? ` · También reporta a: ${lideresFuncionales.join(', ')}` : ''}{nombreSede ? ` · Sede: ${nombreSede}` : ''}{genero ? ` · Género: ${genero}` : ''}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="inline-flex items-center rounded-full bg-marmol-100 px-3 py-1 text-xs font-medium text-marmol-600 capitalize">
            {colaborador.estado.replace(/_/g, ' ')}
          </span>
          {perfil.rol === 'admin_th' && (
            <Link
              href={`/administracion/organigrama?lider=${params.id}#equipo`}
              className="inline-flex items-center gap-1 rounded-lg border border-marmol-200 hover:border-flow-300 text-marmol-600 hover:text-flow-600 text-xs font-medium px-2.5 py-1.5 transition"
            >
              Equipo a cargo
            </Link>
          )}
          {perfil.rol === 'admin_th' && (
            <Link
              href={`/espiral-crecimiento/colaboradores/${params.id}/editar`}
              className="inline-flex items-center gap-1 rounded-lg border border-marmol-200 hover:border-flow-300 text-marmol-600 hover:text-flow-600 text-xs font-medium px-2.5 py-1.5 transition"
            >
              <Pencil size={12} /> Editar
            </Link>
          )}
        </div>
      </div>

      {/* Las cuatro dimensiones, de un vistazo */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Link href={`/espiral-crecimiento/colaboradores/${params.id}/guia-flow`} className="card p-4 hover:border-flow-300 transition">
          <p className="text-xs font-medium text-marmol-500 mb-2 flex items-center gap-1.5">
            <Sparkles size={14} className="text-ser" /> SER
          </p>
          {/* El Ser se describe, no se califica: sin promedio ni semáforo. */}
          {ser ? (
            <>
              <p className="text-lg font-display font-semibold text-secundario">Guía del Flow aplicada</p>
              <p className="text-xs text-marmol-400">
                {Number(serPromedio?.total_aspectos_calificados ?? 0) > 0
                  ? `Esquema con ${serPromedio!.total_aspectos_calificados} ${Number(serPromedio!.total_aspectos_calificados) === 1 ? 'aspecto descrito' : 'aspectos descritos'} · sin nota`
                  : 'Esquema por completar · sin nota'}
              </p>
            </>
          ) : (
            <p className="text-sm text-marmol-700">Pendiente por completar</p>
          )}
          <span className={`${ACCION_TARJETA} mt-3`}>{perfil.rol === 'admin_th' ? 'Ver / completar' : 'Ver'} →</span>
        </Link>
        <Link href={`/espiral-crecimiento/colaboradores/${params.id}/saber`} className="card p-4 hover:border-flow-300 transition">
          <p className="text-xs font-medium text-marmol-500 mb-2 flex items-center gap-1.5">
            <GraduationCap size={14} className="text-saber" /> SABER
          </p>
          <p className="text-2xl font-display font-semibold text-secundario">
            {saber?.porcentaje_cumplimiento != null ? `${saber.porcentaje_cumplimiento}%` : '—'}
          </p>
          <p className="text-xs text-marmol-400">cumplimiento del perfil</p>
          <span className={`${ACCION_TARJETA} mt-3`}>{accionTexto} →</span>
        </Link>
        <div className="card p-4">
          <p className="text-xs font-medium text-marmol-500 mb-2 flex items-center gap-1.5">
            <Briefcase size={14} className="text-hacer" /> HACER
          </p>
          <div className="flex items-center gap-2">
            <p className="text-2xl font-display font-semibold text-secundario">
              {ultimoResultado?.indice_hacer ?? '—'}
            </p>
            <SemaforoBadge nivel={ultimoResultado?.semaforo_hacer as any} />
          </div>
        </div>
        <div className="card p-4">
          <p className="text-xs font-medium text-marmol-500 mb-2 flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-deber" /> DEBER
          </p>
          <div className="flex items-center gap-2">
            <p className="text-2xl font-display font-semibold text-secundario">
              {ultimoResultado?.indice_deber ?? '—'}
            </p>
            <SemaforoBadge nivel={ultimoResultado?.semaforo_deber as any} />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Perfil de cargo (Saber) */}
        <div className="card p-5">
          <h2 className="font-display font-semibold text-secundario mb-3">Perfil de cargo</h2>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-marmol-500">Objetivo del cargo</dt>
            </div>
            <p className="text-marmol-700">{cargo?.objetivo_cargo ?? 'No definido aún.'}</p>
            <div className="flex justify-between pt-2 border-t border-marmol-100">
              <dt className="text-marmol-500">¿Tiene personal a cargo?</dt>
              <dd className="text-marmol-800 font-medium">{cargo?.tiene_personal_a_cargo ? 'Sí' : 'No'}</dd>
            </div>
          </dl>
          <div className="pt-3 mt-3 border-t border-marmol-100">
            <h3 className="text-xs uppercase tracking-wide text-marmol-400 mb-2">Manual de funciones</h3>
            {funcionesCargo && funcionesCargo.length > 0 ? (
              <ul className="space-y-1.5 text-sm text-marmol-700 list-disc pl-4">
                {funcionesCargo.map((f) => (
                  <li key={f.id}>
                    {f.funcion}
                    {(f.proceso || f.periodicidad) && (
                      <span className="text-xs text-marmol-400"> · {[f.proceso, f.periodicidad].filter(Boolean).join(' · ')}</span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-marmol-400">Este cargo aún no tiene funciones definidas.</p>
            )}
          </div>
        </div>

        {/* Inducción */}
        <Link href={`/espiral-crecimiento/colaboradores/${params.id}/induccion`} className="card p-5 block hover:border-flow-300 transition">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-semibold text-secundario flex items-center gap-1.5">
              <GraduationCap size={16} /> Inducción
            </h2>
            {pctInduccion !== null && (
              <span className="text-sm font-semibold text-secundario">{pctInduccion}%</span>
            )}
          </div>
          {totalInduccion === 0 ? (
            <p className="text-sm text-marmol-400">Sin plan de inducción asignado todavía.</p>
          ) : (
            <>
              <div className="h-2 rounded-full bg-marmol-100 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-flow-500 to-acento rounded-full" style={{ width: `${pctInduccion}%` }} />
              </div>
              <p className="text-xs text-marmol-400 mt-1.5">
                {completadosInduccion} de {totalInduccion} puntos cumplidos
              </p>
            </>
          )}
        <span className={`${ACCION_TARJETA} mt-3`}>{accionTexto} →</span>
        </Link>

        {/* Hoja de vida / formación */}
        <Link href={`/espiral-crecimiento/colaboradores/${params.id}/hoja-vida`} className="card p-5 block hover:border-flow-300 transition">
          <h2 className="font-display font-semibold text-secundario mb-3 flex items-center gap-1.5">
            <Clock size={16} /> Hoja de vida y certificaciones
          </h2>
          {!hojaVida || hojaVida.length === 0 ? (
            <p className="text-sm text-marmol-400">Sin registros de formación cargados.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {hojaVida.map((h) => (
                <li key={h.id} className="flex justify-between border-b border-marmol-100 pb-2 last:border-0">
                  <div>
                    <p className="font-medium text-marmol-800">{h.titulo}</p>
                    <p className="text-xs text-marmol-400">
                      {({ academica: 'Formación académica', certificacion: 'Certificación', curso: 'Curso', experiencia_laboral: 'Experiencia laboral' } as Record<string, string>)[h.tipo ?? ""] ?? h.tipo?.replace(/_/g, ' ')}
                    </p>
                  </div>
                  {h.fecha_vencimiento && (
                    <span className="text-xs text-medio">Vence: {formatearFecha(h.fecha_vencimiento)}</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        <span className={`${ACCION_TARJETA} mt-3`}>{accionTexto} →</span>
        </Link>
      </div>

      {/* Plan de Desarrollo Individual */}
      <div className="card p-5">
        <h2 className="font-display font-semibold text-secundario mb-3 flex items-center gap-1.5">
          <Target size={16} /> Plan de Desarrollo Individual
        </h2>
        {!pdi || pdi.length === 0 ? (
          <p className="text-sm text-marmol-400">Sin acciones de desarrollo registradas todavía.</p>
        ) : (
          <div className="space-y-2">
            {pdi.map((p) => (
              <div key={p.id} className="flex items-center justify-between border-b border-marmol-100 pb-2 last:border-0">
                <div>
                  <p className="text-sm font-medium text-marmol-800">{p.accion}</p>
                  <p className="text-xs text-marmol-400">
                    Origen: {p.origen} · Brecha: {p.brecha_detectada}
                  </p>
                </div>
                <span className="text-xs rounded-full bg-marmol-100 px-2 py-0.5 capitalize text-marmol-600">
                  {p.estado.replace(/_/g, ' ')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {puedeVerDocumentos && (
          <Link
            href={`/espiral-crecimiento/colaboradores/${params.id}/documentos`}
            className="card p-5 flex items-center gap-2 hover:border-flow-300 transition"
          >
            <FolderLock size={16} className="text-flow-600" />
            <span className="text-sm font-medium text-marmol-800">Documentos y certificado laboral</span>
            <span className={`${ACCION_TARJETA} ml-auto`}>Abrir →</span>
          </Link>
        )}

        {puedeVerIncapacidades && (
          <Link
            href={`/espiral-crecimiento/colaboradores/${params.id}/incapacidades`}
            className="card p-5 flex items-center gap-2 hover:border-flow-300 transition"
          >
            <HeartPulse size={16} className="text-flow-600" />
            <span className="text-sm font-medium text-marmol-800">Incapacidades</span>
            <span className={`${ACCION_TARJETA} ml-auto`}>Abrir →</span>
          </Link>
        )}

        {puedeVerIncapacidades && (
          <Link
            href={`/espiral-crecimiento/colaboradores/${params.id}/examenes`}
            className="card p-5 flex items-center gap-2 hover:border-flow-300 transition"
          >
            <Stethoscope size={16} className="text-flow-600" />
            <span className="text-sm font-medium text-marmol-800">Exámenes médicos</span>
            <span className={`${ACCION_TARJETA} ml-auto`}>Abrir →</span>
          </Link>
        )}

        {puedeVerHistorial && (
          <Link
            href={`/espiral-crecimiento/colaboradores/${params.id}/historial`}
            className="card p-5 flex items-center gap-2 hover:border-flow-300 transition"
          >
            <History size={16} className="text-flow-600" />
            <span className="text-sm font-medium text-marmol-800">Ver historial y línea de tiempo</span>
            <span className={`${ACCION_TARJETA} ml-auto`}>Abrir →</span>
          </Link>
        )}

        {puedeVerFechasEspeciales && (
          <Link
            href={`/espiral-crecimiento/colaboradores/${params.id}/fechas-especiales`}
            className="card p-5 flex items-center gap-2 hover:border-flow-300 transition"
          >
            <CalendarHeart size={16} className="text-flow-600" />
            <span className="text-sm font-medium text-marmol-800">Fechas especiales</span>
            <span className={`${ACCION_TARJETA} ml-auto`}>Abrir →</span>
          </Link>
        )}

        {puedeVerDotacion && (
          <Link
            href={`/espiral-crecimiento/colaboradores/${params.id}/dotacion`}
            className="card p-5 flex items-center gap-2 hover:border-flow-300 transition"
          >
            <Shirt size={16} className="text-flow-600" />
            <span className="text-sm font-medium text-marmol-800">Dotación</span>
            <span className={`${ACCION_TARJETA} ml-auto`}>Abrir →</span>
          </Link>
        )}
      </div>

      {colaborador.estado === 'en_proceso_salida' && puedeVerDotacion && (
        <p className="text-xs text-medio bg-medio/10 border border-medio/20 rounded-lg px-3 py-2">
          Esta persona está en proceso de salida — revisa en Dotación que no queden equipos ni elementos
          pendientes de devolución.
        </p>
      )}
    </div>
  );
}
