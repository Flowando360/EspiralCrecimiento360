import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { getPerfilActual } from '@/lib/supabase/get-perfil-actual';
import { notFound, redirect } from 'next/navigation';
import { TableroPostulaciones } from '@/components/reclutamiento/tablero-postulaciones';
import { EnlacePostulacion } from '@/components/reclutamiento/enlace-postulacion';
import { DifusionVacante } from '@/components/reclutamiento/difusion-vacante';
import { SelectorEstadoVacante } from '@/components/reclutamiento/selector-estado-vacante';
import { EditarVacante } from '@/components/reclutamiento/editar-vacante';
import { EnviarALider } from '@/components/reclutamiento/enviar-a-lider';
import { ArrowLeft, Briefcase, Wallet, UserCog } from 'lucide-react';
import { IA_OFERTA_DISPONIBLE } from '@/lib/reclutamiento/oferta';
import { formatearFecha } from '@/lib/utils';
import { EvaluacionesLider } from '@/components/reclutamiento/evaluaciones-lider';

const ESTADO_LABEL: Record<string, string> = { abierta: 'Abierta', pausada: 'En pausa', cancelada: 'Cancelada', cubierta: 'Cubierto', cerrada: 'Cerrada' };
const ESTADO_CLASE: Record<string, string> = {
  abierta: 'bg-alto/10 text-alto',
  pausada: 'bg-medio/10 text-medio',
  cancelada: 'bg-bajo/10 text-bajo',
  cubierta: 'bg-flow-50 text-flow-700',
  cerrada: 'bg-marmol-200 text-marmol-500',
};

export default async function DetalleVacantePage({ params }: { params: { id: string } }) {
  const perfil = await getPerfilActual();
  if (!perfil) return null;
  if (!['admin_th', 'lider'].includes(perfil.rol)) redirect('/inicio');

  const supabase = createClient();

  const { data: vacante } = await supabase
    .from('vacantes')
    .select(
      'id, empresa_id, titulo, descripcion, modalidad, ciudad, horario, tipo_contrato, requisitos, beneficios, estado, fecha_apertura, fecha_cierre, presupuesto_salarial, cargo:cargos(id, nombre), lider_solicitante:lider_solicitante_id(id, nombre_completo)'
    )
    .eq('id', params.id)
    .maybeSingle();

  if (!vacante || vacante.empresa_id !== perfil.empresa_id) notFound();

  // Solo pueden evaluar candidatos quienes tienen usuario con rol de líder: las reglas de
  // seguridad no dejan ver al candidato a nadie más, así que no se ofrecen otras personas.
  const { data: cuentasLider } = await supabase
    .from('perfiles_usuario')
    .select('id')
    .eq('empresa_id', perfil.empresa_id)
    .eq('rol', 'lider')
    .eq('activo', true);
  const idsCuentasLider = (cuentasLider ?? []).map((c) => c.id);

  const [{ data: postulaciones }, { data: colaboradores }, { data: candidatosEmpresa }, { data: cargos }, { data: lideres }] = await Promise.all([
    supabase
      .from('postulaciones')
      .select(
        `id, etapa, calificacion, notas, descartado_motivo, orden, created_at,
         evaluacion_lider, evaluacion_lider_en,
         candidato:candidatos(id, nombre_completo, correo, telefono, hoja_vida_url, numero_documento),
         entrevistas(id, fecha_hora, modalidad, estado, notas, entrevistador:colaboradores(id, nombre_completo))`
      )
      .eq('vacante_id', params.id)
      .order('created_at', { ascending: true }),
    supabase
      .from('colaboradores')
      .select('id, nombre_completo')
      .eq('empresa_id', perfil.empresa_id)
      .eq('estado', 'activo')
      .order('nombre_completo'),
    supabase
      .from('candidatos')
      .select('id, nombre_completo, correo')
      .eq('empresa_id', perfil.empresa_id)
      .order('nombre_completo'),
    supabase.from('cargos').select('id, nombre').eq('empresa_id', perfil.empresa_id).order('nombre'),
    supabase
      .from('colaboradores')
      .select('id, nombre_completo')
      .eq('empresa_id', perfil.empresa_id)
      .in('estado', ['activo', 'periodo_prueba'])
      .in('usuario_id', idsCuentasLider.length > 0 ? idsCuentasLider : ['00000000-0000-0000-0000-000000000000'])
      .order('nombre_completo'),
  ]);

  // Procesos anteriores de cada candidato (en otras vacantes): TH ve de un vistazo si ya participó antes.
  const idsCandidatosVacante = (postulaciones ?? []).map((p: any) => p.candidato.id);
  const { data: previas } = idsCandidatosVacante.length
    ? await supabase
        .from('postulaciones')
        .select('candidato_id, etapa, descartado_motivo, created_at, vacante:vacantes(titulo)')
        .in('candidato_id', idsCandidatosVacante)
        .neq('vacante_id', params.id)
        .order('created_at', { ascending: false })
    : { data: [] as any[] };
  const historicoPorCandidato = new Map<string, { titulo: string; etapa: string; motivo: string | null; fecha: string }[]>();
  for (const x of (previas ?? []) as any[]) {
    const lista = historicoPorCandidato.get(x.candidato_id) ?? [];
    lista.push({ titulo: x.vacante?.titulo ?? 'Otra vacante', etapa: x.etapa, motivo: x.descartado_motivo, fecha: x.created_at });
    historicoPorCandidato.set(x.candidato_id, lista);
  }
  const postulacionesConHistorico = (postulaciones ?? []).map((p: any) => ({ ...p, historico: historicoPorCandidato.get(p.candidato.id) ?? [] }));

  const idsYaPostulados = new Set((postulaciones ?? []).map((p: any) => p.candidato.id));
  const candidatosDisponibles = (candidatosEmpresa ?? []).filter((c) => !idsYaPostulados.has(c.id));

  return (
    <div className="space-y-6">
      <div>
        <Link href="/reclutamiento" className="inline-flex items-center gap-1 text-xs text-marmol-400 hover:text-marmol-600 mb-2">
          <ArrowLeft size={12} /> Volver a Reclutamiento
        </Link>
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold text-secundario flex items-center gap-2">
              <Briefcase size={22} className="text-flow-600" /> {vacante.titulo}
            </h1>
            <p className="text-sm text-marmol-500 mt-1">
              Cargo: {(vacante.cargo as any)?.nombre ?? 'Sin cargo'} · Abierta el {formatearFecha(vacante.fecha_apertura)}
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-marmol-500">
              <span className="inline-flex items-center gap-1">
                <UserCog size={12} /> Líder solicitante: {(vacante.lider_solicitante as any)?.nombre_completo ?? 'Sin especificar'}
              </span>
              {vacante.presupuesto_salarial != null && (
                <span className="inline-flex items-center gap-1">
                  <Wallet size={12} /> Presupuesto: $ {Number(vacante.presupuesto_salarial).toLocaleString('es-CO')}
                </span>
              )}
            </div>
            {vacante.descripcion && <p className="text-sm text-marmol-600 mt-2 max-w-2xl">{vacante.descripcion}</p>}
            {perfil.rol === 'admin_th' && (
              <div className="mt-2">
                <EditarVacante
                  vacanteId={vacante.id}
                  cargos={cargos ?? []}
                  lideres={lideres ?? []}
                  datosIniciales={{
                    titulo: vacante.titulo,
                    descripcion: vacante.descripcion ?? '',
                    cargoId: (vacante.cargo as any)?.id ?? '',
                    liderSolicitanteId: (vacante.lider_solicitante as any)?.id ?? '',
                    presupuestoSalarial: vacante.presupuesto_salarial != null ? String(vacante.presupuesto_salarial) : '',
                    modalidad: (vacante as any).modalidad ?? '',
                    ciudad: (vacante as any).ciudad ?? '',
                    horario: (vacante as any).horario ?? '',
                    tipoContrato: (vacante as any).tipo_contrato ?? '',
                    requisitos: (vacante as any).requisitos ?? '',
                    beneficios: (vacante as any).beneficios ?? '',
                  }}
                  iaDisponible={IA_OFERTA_DISPONIBLE()}
                />
              </div>
            )}
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className={`text-xs font-medium rounded-full px-2.5 py-1 ${ESTADO_CLASE[vacante.estado]}`}>{ESTADO_LABEL[vacante.estado]}</span>
            {perfil.rol === 'admin_th' && <SelectorEstadoVacante vacanteId={vacante.id} estadoActual={vacante.estado} />}
          </div>
        </div>
      </div>

      {perfil.rol === 'admin_th' && <EnlacePostulacion vacanteId={vacante.id} />}
      {perfil.rol === 'admin_th' && vacante.estado === 'abierta' && <DifusionVacante vacanteId={vacante.id} />}

      {perfil.rol === 'lider' && (postulaciones ?? []).some((p: any) => p.etapa === 'evaluacion_lider') && (
        <section className="space-y-3 max-w-2xl">
          <h2 className="font-display font-semibold text-secundario">Candidatos para evaluar</h2>
          <EvaluacionesLider
            items={(postulaciones ?? [])
              .filter((p: any) => p.etapa === 'evaluacion_lider')
              .map((p: any) => ({ id: p.id, candidatoId: p.candidato?.id ?? null, candidato: p.candidato?.nombre_completo ?? '', vacante: vacante.titulo }))}
          />
        </section>
      )}

      <TableroPostulaciones
        vacanteId={vacante.id}
        cargoId={(vacante.cargo as any)?.id ?? ''}
        postulaciones={postulacionesConHistorico as any}
        colaboradores={colaboradores ?? []}
        candidatosDisponibles={candidatosDisponibles}
        puedeAdministrar={perfil.rol === 'admin_th'}
        miColaboradorId={perfil.colaborador_id}
      />

      {perfil.rol === 'admin_th' && (
        <section className="card p-4 space-y-3">
          <div>
            <h2 className="font-display font-semibold text-secundario text-sm">Evaluación por el líder</h2>
            <p className="text-xs text-marmol-400">
              Paso 2: envía a un líder los candidatos preseleccionados. El líder solo verá a quien le asignes y por el plazo que definas.
            </p>
          </div>
          {(postulaciones ?? []).filter((p: any) => p.etapa === 'preseleccionado' || p.etapa === 'devuelto_th').length === 0 ? (
            <p className="text-sm text-marmol-500">No hay candidatos preseleccionados para enviar.</p>
          ) : (
            (postulaciones ?? [])
              .filter((p: any) => p.etapa === 'preseleccionado' || p.etapa === 'devuelto_th')
              .map((p: any) => (
                <div key={p.id} className="border-b border-marmol-50 last:border-0 py-2 space-y-1.5">
                  <p className="text-sm font-medium text-marmol-800">{p.candidato?.nombre_completo}</p>
                  {p.etapa === 'devuelto_th' && p.evaluacion_lider && (
                    <p className="text-xs text-marmol-600 bg-marmol-50 rounded-lg p-2">Apreciaciones del líder: {p.evaluacion_lider}</p>
                  )}
                  <EnviarALider postulacionId={p.id} lideres={(lideres ?? []) as any} />
                </div>
              ))
          )}
        </section>
      )}
    </div>
  );
}
