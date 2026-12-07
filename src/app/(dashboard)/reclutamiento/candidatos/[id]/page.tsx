import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { getPerfilActual } from '@/lib/supabase/get-perfil-actual';
import { obtenerUrlFirmadaHojaVidaCandidato } from '@/lib/supabase/storage';
import { notFound, redirect } from 'next/navigation';
import { PanelReferencias } from '@/components/reclutamiento/panel-referencias';
import { EditarCandidato, SubirHojaVidaCandidato } from '@/components/reclutamiento/editar-candidato';
import { CalificacionEstrellas } from '@/components/reclutamiento/calificacion-estrellas';
import { formatearFecha } from '@/lib/utils';
import { ArrowLeft, User, FileText, Briefcase } from 'lucide-react';

const ETAPA_LABEL: Record<string, string> = {
  recibido: 'Recibido',
  preseleccionado: 'Preseleccionado',
  evaluacion_lider: 'En evaluación del líder',
  devuelto_th: 'Devuelto por el líder',
  entrevista: 'Entrevista',
  prueba: 'Prueba',
  oferta: 'Oferta',
  contratado: 'Contratado',
  descartado: 'Descartado',
};

export default async function FichaCandidatoPage({ params }: { params: { id: string } }) {
  const perfil = await getPerfilActual();
  if (!perfil) return null;
  if (!['admin_th', 'lider'].includes(perfil.rol)) redirect('/inicio');

  const supabase = createClient();
  const { data: candidato } = await supabase
    .from('candidatos')
    .select('id, empresa_id, nombre_completo, numero_documento, correo, telefono, hoja_vida_url, linkedin_url, notas, origen, created_at')
    .eq('id', params.id)
    .maybeSingle();

  if (!candidato || candidato.empresa_id !== perfil.empresa_id) notFound();

  const [{ data: postulaciones }, { data: referencias }, urlHojaVida] = await Promise.all([
    supabase
      .from('postulaciones')
      .select('id, etapa, calificacion, created_at, updated_at, descartado_motivo, evaluacion_lider, notas, vacante:vacantes(id, titulo)')
      .eq('candidato_id', params.id)
      .order('created_at', { ascending: false }),
    supabase
      .from('referencias_candidato')
      .select('id, nombre_referencia, telefono_referencia, relacion, verificada, notas, verificado_en')
      .eq('candidato_id', params.id)
      .order('created_at', { ascending: false }),
    obtenerUrlFirmadaHojaVidaCandidato(candidato.hoja_vida_url, perfil.empresa_id),
  ]);

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <Link href={perfil.rol === 'admin_th' ? '/reclutamiento/candidatos' : '/reclutamiento'} className="inline-flex items-center gap-1 text-xs text-marmol-400 hover:text-marmol-600 mb-2">
          <ArrowLeft size={12} /> {perfil.rol === 'admin_th' ? 'Volver al banco de candidatos' : 'Volver a Reclutamiento'}
        </Link>
        <h1 className="font-display text-2xl font-semibold text-secundario flex items-center gap-2">
          <User size={22} className="text-flow-600" /> {candidato.nombre_completo}
        </h1>
        <p className="text-sm text-marmol-500 mt-1">
          {[candidato.correo, candidato.telefono, candidato.numero_documento].filter(Boolean).join(' · ') || 'Sin datos de contacto'}
        </p>
      </div>

      <div className="card p-5 space-y-2">
        <h2 className="font-display font-semibold text-secundario mb-1 flex items-center gap-1.5">
          <FileText size={16} /> Hoja de vida y datos de contacto
        </h2>
        {urlHojaVida ? (
          <a href={urlHojaVida} target="_blank" rel="noopener noreferrer" className="text-sm text-flow-600 hover:underline block">
            Ver / descargar hoja de vida
          </a>
        ) : (
          <p className="text-sm text-marmol-400">Sin hoja de vida cargada.</p>
        )}
        {perfil.rol === 'admin_th' && <SubirHojaVidaCandidato candidatoId={candidato.id} />}
        {candidato.linkedin_url && (
          <p className="text-sm">
            <a href={candidato.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-flow-600 hover:underline">
              Perfil de LinkedIn
            </a>
          </p>
        )}
        {candidato.notas && <p className="text-sm text-marmol-600 mt-2 whitespace-pre-wrap">{candidato.notas}</p>}

        {perfil.rol === 'admin_th' && (
          <div className="pt-2 border-t border-marmol-100 mt-2">
            <EditarCandidato
              candidatoId={candidato.id}
              datosIniciales={{
                nombreCompleto: candidato.nombre_completo,
                correo: candidato.correo ?? '',
                telefono: candidato.telefono ?? '',
                linkedinUrl: candidato.linkedin_url ?? '',
                notas: candidato.notas ?? '',
              }}
            />
          </div>
        )}
      </div>

      <div className="card p-5">
        <h2 className="font-display font-semibold text-secundario mb-3 flex items-center gap-1.5">
          <Briefcase size={16} /> Histórico de procesos de selección{postulaciones && postulaciones.length > 0 ? ` (${postulaciones.length})` : ''}
        </h2>
        {!postulaciones || postulaciones.length === 0 ? (
          <p className="text-sm text-marmol-400">Sin postulaciones registradas.</p>
        ) : (
          <ul className="space-y-3">
            {postulaciones.map((p: any) => (
              <li key={p.id} className="rounded-lg border border-marmol-100 p-3 space-y-1.5">
                <Link href={`/reclutamiento/vacantes/${p.vacante.id}`} className="flex items-center justify-between gap-3 text-sm hover:text-flow-600">
                  <span className="font-medium text-marmol-800">{p.vacante.titulo}</span>
                  <span className="flex items-center gap-2 text-xs text-marmol-500 shrink-0">
                    {ETAPA_LABEL[p.etapa]}
                    {p.calificacion != null && <CalificacionEstrellas valor={p.calificacion} soloLectura tamano={12} />}
                  </span>
                </Link>
                <p className="text-xs text-marmol-400">
                  Se postuló el {formatearFecha(p.created_at)}
                  {p.etapa === 'contratado' || p.etapa === 'descartado' ? ` · cerrado el ${formatearFecha(p.updated_at)}` : ''}
                </p>
                {p.descartado_motivo && (
                  <p className="text-xs text-marmol-600">
                    <span className="font-medium">Motivo del descarte:</span> {p.descartado_motivo}
                  </p>
                )}
                {p.evaluacion_lider && (
                  <p className="text-xs text-marmol-600">
                    <span className="font-medium">Apreciación del líder:</span> {p.evaluacion_lider}
                  </p>
                )}
                {p.notas && (
                  <p className="text-xs text-marmol-600">
                    <span className="font-medium">Notas:</span> {p.notas}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <PanelReferencias candidatoId={candidato.id} referencias={referencias ?? []} puedeAdministrar={perfil.rol === 'admin_th'} />
    </div>
  );
}
