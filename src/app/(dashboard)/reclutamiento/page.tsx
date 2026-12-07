import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { getPerfilActual } from '@/lib/supabase/get-perfil-actual';
import { Briefcase, Plus, Users } from 'lucide-react';
import { EvaluacionesLider } from '@/components/reclutamiento/evaluaciones-lider';
import { formatearFecha } from '@/lib/utils';

const ESTADO_LABEL: Record<string, string> = { abierta: 'Abierta', pausada: 'En pausa', cancelada: 'Cancelada', cubierta: 'Cubierto', cerrada: 'Cerrada' };
const ESTADO_CLASE: Record<string, string> = {
  abierta: 'bg-alto/10 text-alto',
  pausada: 'bg-medio/10 text-medio',
  cancelada: 'bg-bajo/10 text-bajo',
  cubierta: 'bg-flow-50 text-flow-700',
  cerrada: 'bg-marmol-200 text-marmol-500',
};

export default async function ReclutamientoPage() {
  const perfil = await getPerfilActual();
  if (!perfil) return null;
  if (!['admin_th', 'lider'].includes(perfil.rol)) redirect('/inicio');

  const supabase = createClient();
  const { data: vacantes } = await supabase
    .from('vacantes')
    .select(
      'id, titulo, estado, fecha_apertura, fecha_cierre, cargo:cargos(nombre), lider_solicitante:lider_solicitante_id(nombre_completo), postulaciones(count)'
    )
    .eq('empresa_id', perfil.empresa_id)
    .order('created_at', { ascending: false });

  // Paso 2 del flujo, lado del líder: solo llegan los candidatos que Talento Humano le asignó y están vigentes (RLS).
  const { data: evaluacionesRaw } =
    perfil.rol === 'lider'
      ? await supabase
          .from('postulaciones')
          .select('id, candidato:candidatos(id, nombre_completo), vacante:vacantes(titulo)')
          .eq('etapa', 'evaluacion_lider')
      : { data: [] };
  const evaluaciones = (evaluacionesRaw ?? []).map((e: any) => ({ id: e.id, candidatoId: e.candidato?.id ?? null, candidato: e.candidato?.nombre_completo ?? '', vacante: e.vacante?.titulo ?? '' }));

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold text-secundario flex items-center gap-2">
            <Briefcase size={22} className="text-flow-600" /> Reclutamiento y Selección
          </h1>
          <p className="text-sm text-marmol-500 mt-1">
            Banco de candidatos, vacantes y el proceso de selección de cada una — desde la postulación hasta
            la contratación.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/reclutamiento/candidatos"
            className="inline-flex items-center gap-1.5 rounded-lg border border-marmol-200 hover:bg-marmol-50 text-marmol-700 text-sm font-medium px-3 py-2 transition"
          >
            <Users size={15} /> Banco de candidatos
          </Link>
          {perfil.rol === 'admin_th' && (
            <Link
              href="/reclutamiento/vacantes/nueva"
              className="inline-flex items-center gap-1.5 rounded-lg bg-flow-500 hover:bg-flow-600 text-white text-sm font-medium px-3 py-2 transition"
            >
              <Plus size={15} /> Nueva vacante
            </Link>
          )}
        </div>
      </div>

      {perfil.rol === 'lider' && evaluaciones.length > 0 && (
        <section className="space-y-3">
          <div>
            <h2 className="font-display font-semibold text-secundario">Candidatos para evaluar</h2>
            <p className="text-sm text-marmol-500">Deja tus apreciaciones sobre cada candidato asignado y devuélvelo a Talento Humano.</p>
          </div>
          <EvaluacionesLider items={evaluaciones} />
        </section>
      )}

      {!vacantes || vacantes.length === 0 ? (
        <div className="card p-6 text-sm text-marmol-500">
          Todavía no hay vacantes creadas.
          {perfil.rol === 'admin_th' && ' Crea la primera con el botón "Nueva vacante".'}
        </div>
      ) : (
        <div className="grid gap-3">
          {vacantes.map((v: any) => (
            <Link
              key={v.id}
              href={`/reclutamiento/vacantes/${v.id}`}
              className="card p-4 flex items-center justify-between hover:border-flow-300 transition"
            >
              <div>
                <p className="font-medium text-marmol-800">{v.titulo}</p>
                <p className="text-xs text-marmol-400 mt-0.5">
                  {v.cargo?.nombre ?? 'Sin cargo'}
                  {v.lider_solicitante?.nombre_completo ? ` · Solicita: ${v.lider_solicitante.nombre_completo}` : ''} · Abierta el {formatearFecha(v.fecha_apertura)}
                  {v.fecha_cierre ? ` · Cerrada el ${formatearFecha(v.fecha_cierre)}` : ''}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {/* El líder solo puede leer los candidatos que le asignaron: el total le saldría en cero. */}
                {perfil.rol === 'admin_th' && (
                  <span className="text-xs text-marmol-400">
                    {v.postulaciones?.[0]?.count ?? 0} candidato{(v.postulaciones?.[0]?.count ?? 0) === 1 ? '' : 's'}
                  </span>
                )}
                <span className={`text-xs font-medium rounded-full px-2.5 py-1 ${ESTADO_CLASE[v.estado]}`}>
                  {ESTADO_LABEL[v.estado]}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
