'use server';

import { createClient } from '@/lib/supabase/server';
import { getPerfilActual } from '@/lib/supabase/get-perfil-actual';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { otorgarPuntos, PUNTOS_PROCESOS } from '@/lib/nexa/gamificacion';
import { hoyISO } from '@/lib/utils';

const RUTA = '/procesos-gestion/documentos';

/** Cualquiera con acceso al módulo puede VER; solo quien esté asignado a la
 * etapa (o admin_th, que conserva su rol de superusuario) puede ACTUAR --
 * ver comprobarAsignado(). */
async function requerirAccesoModulo() {
  const perfil = await getPerfilActual();
  if (!perfil || !['admin_th', 'lider', 'gerencia'].includes(perfil.rol)) return null;
  return perfil;
}

/** Confirmar lectura: abierto a cualquier colaborador de la empresa (punto 3.2), no solo a quien ya tiene acceso al módulo. */
async function requerirAccesoConfirmacion() {
  const perfil = await getPerfilActual();
  if (!perfil || !['admin_th', 'lider', 'gerencia', 'colaborador'].includes(perfil.rol)) return null;
  return perfil;
}

/** Solicitar documento: admin_th y líder (el "Líder SIG" de la conversación con Nexus, hasta que se valide un rol separado). */
async function requerirSolicitante() {
  const perfil = await getPerfilActual();
  if (!perfil || !['admin_th', 'lider'].includes(perfil.rol)) return null;
  return perfil;
}

/** admin_th siempre puede actuar (superusuario del módulo); si la etapa
 * tiene a alguien asignado, esa persona también puede -- si no hay nadie
 * asignado, solo admin_th, exactamente el comportamiento de antes de esta
 * migración. */
function estaAsignado(perfil: { rol: string; colaborador_id: string | null }, asignadoId: string | null): boolean {
  if (perfil.rol === 'admin_th') return true;
  return Boolean(asignadoId) && perfil.colaborador_id === asignadoId;
}

/** Respaldo si la empresa todavía no tiene `documental_prefijos_tipo` guardado (columna con default, así que en la práctica siempre debería venir). */
const TIPO_DOC_PREFIJO_DEFECTO: Record<string, string> = {
  procedimiento: 'PO',
  politica: 'PL',
  formato: 'FO',
  instructivo: 'IN',
  registro: 'RE',
};

/** Estructura de código configurable por empresa (Administración → Configuración) -- spec sección 9. */
async function generarCodigoDocumento(
  supabase: ReturnType<typeof createClient>,
  empresaId: string,
  procesoId: string,
  procesoCodigo: string | null,
  tipoDocumento: string
) {
  const [{ count }, { data: empresa }] = await Promise.all([
    supabase.from('documentos_proceso').select('id', { count: 'exact', head: true }).eq('proceso_id', procesoId).eq('tipo_documento', tipoDocumento),
    supabase.from('empresas').select('documental_prefijos_tipo, documental_separador_codigo, documental_digitos_consecutivo').eq('id', empresaId).maybeSingle(),
  ]);
  const prefijos = (empresa?.documental_prefijos_tipo as Record<string, string> | null) ?? TIPO_DOC_PREFIJO_DEFECTO;
  const separador = empresa?.documental_separador_codigo ?? '-';
  const digitos = empresa?.documental_digitos_consecutivo ?? 3;
  const consecutivo = String((count ?? 0) + 1).padStart(digitos, '0');
  return [procesoCodigo ?? 'DOC', prefijos[tipoDocumento] ?? 'DO', consecutivo].join(separador);
}

function siguienteVersion(versionActual: string) {
  const n = parseInt(versionActual.replace(/\D/g, ''), 10);
  const siguiente = Number.isFinite(n) ? n + 1 : 1;
  return `v${String(siguiente).padStart(3, '0')}`;
}

const SolicitudSchema = z.object({
  procesoId: z.string().uuid(),
  documentoId: z.string().uuid().optional(),
  tipoSolicitud: z.enum(['crear', 'actualizar', 'anular']),
  nombreDocumento: z.string().trim().optional(),
  tipoDocumento: z.enum(['procedimiento', 'politica', 'formato', 'instructivo', 'registro']).optional(),
  archivoPropuestoUrl: z.string().trim().optional(),
  justificacion: z.string().trim().optional(),
  revisorId: z.string().uuid().optional(),
  validadorId: z.string().uuid().optional(),
  elaboradoPor: z.string().trim().optional(),
  revisadoPor: z.string().trim().optional(),
  ubicacion: z.string().trim().optional(),
  formato: z.string().trim().optional(),
});

/**
 * Crea la solicitud en 'borrador' -- todavía no entra a ningún flujo de
 * aprobación, el solicitante la puede revisar y enviarla cuando quiera (o
 * cancelarla) con enviarSolicitudARevision/cancelarBorrador.
 */
export async function solicitarDocumento(input: z.infer<typeof SolicitudSchema>) {
  const perfil = await requerirSolicitante();
  if (!perfil) return { ok: false as const, error: 'No autorizado' };

  const parsed = SolicitudSchema.safeParse(input);
  if (!parsed.success) return { ok: false as const, error: parsed.error.issues[0]?.message ?? 'Datos inválidos' };
  const d = parsed.data;

  if (d.tipoSolicitud === 'crear' && (!d.nombreDocumento || !d.tipoDocumento)) {
    return { ok: false as const, error: 'Nombre y tipo de documento son requeridos para crear' };
  }
  if (d.tipoSolicitud !== 'crear' && !d.documentoId) {
    return { ok: false as const, error: 'Selecciona el documento' };
  }

  const supabase = createClient();
  const { data, error } = await supabase
    .from('solicitudes_documento')
    .insert({
      proceso_id: d.procesoId,
      documento_id: d.documentoId || null,
      tipo_solicitud: d.tipoSolicitud,
      nombre_documento: d.nombreDocumento || null,
      tipo_documento: d.tipoDocumento || null,
      archivo_propuesto_url: d.archivoPropuestoUrl || null,
      justificacion: d.justificacion || null,
      solicitante_id: perfil.colaborador_id,
      revisor_id: d.revisorId || null,
      validador_id: d.validadorId || null,
      elaborado_por: d.elaboradoPor || null,
      revisado_por: d.revisadoPor || null,
      ubicacion: d.ubicacion || null,
      formato: d.formato || null,
      estado: 'borrador',
    })
    .select('id')
    .single();

  if (error) return { ok: false as const, error: error.message };
  revalidatePath(RUTA);
  return { ok: true as const, id: data.id as string };
}

/** Borrador -> En revisión. Solo el solicitante (dueño del borrador) o admin_th. */
export async function enviarSolicitudARevision(id: string) {
  const perfil = await getPerfilActual();
  if (!perfil || !['admin_th', 'lider'].includes(perfil.rol)) return { ok: false as const, error: 'No autorizado' };

  const supabase = createClient();
  const { data: s } = await supabase.from('solicitudes_documento').select('id, estado, solicitante_id').eq('id', id).maybeSingle();
  if (!s) return { ok: false as const, error: 'Solicitud no encontrada' };
  if (s.estado !== 'borrador') return { ok: false as const, error: 'Esta solicitud ya no está en borrador' };
  if (!(perfil.rol === 'admin_th' || perfil.colaborador_id === s.solicitante_id)) {
    return { ok: false as const, error: 'Solo quien la creó puede enviarla a revisión' };
  }

  const { error } = await supabase
    .from('solicitudes_documento')
    .update({ estado: 'en_revision', enviado_revision_at: new Date().toISOString() })
    .eq('id', id);
  if (error) return { ok: false as const, error: error.message };
  revalidatePath(RUTA);
  return { ok: true as const };
}

/** Borrador -> Cancelada. Solo el solicitante (dueño del borrador) o admin_th. */
export async function cancelarBorrador(id: string) {
  const perfil = await getPerfilActual();
  if (!perfil || !['admin_th', 'lider'].includes(perfil.rol)) return { ok: false as const, error: 'No autorizado' };

  const supabase = createClient();
  const { data: s } = await supabase.from('solicitudes_documento').select('id, estado, solicitante_id').eq('id', id).maybeSingle();
  if (!s) return { ok: false as const, error: 'Solicitud no encontrada' };
  if (s.estado !== 'borrador') return { ok: false as const, error: 'Esta solicitud ya no está en borrador' };
  if (!(perfil.rol === 'admin_th' || perfil.colaborador_id === s.solicitante_id)) {
    return { ok: false as const, error: 'Solo quien la creó puede cancelarla' };
  }

  const { error } = await supabase.from('solicitudes_documento').update({ estado: 'cancelada' }).eq('id', id);
  if (error) return { ok: false as const, error: error.message };
  revalidatePath(RUTA);
  return { ok: true as const };
}

/** En revisión -> En validación. Solo el revisor asignado (si hay uno) o admin_th. */
export async function aprobarRevision(id: string, comentarios?: string) {
  const perfil = await requerirAccesoModulo();
  if (!perfil) return { ok: false as const, error: 'No autorizado' };

  const supabase = createClient();
  const { data: s } = await supabase.from('solicitudes_documento').select('id, estado, revisor_id').eq('id', id).maybeSingle();
  if (!s) return { ok: false as const, error: 'Solicitud no encontrada' };
  if (s.estado !== 'en_revision') return { ok: false as const, error: 'Esta solicitud no está en revisión' };
  if (!estaAsignado(perfil, s.revisor_id as string | null)) return { ok: false as const, error: 'No estás asignado como revisor de esta solicitud' };

  const { error } = await supabase
    .from('solicitudes_documento')
    .update({ estado: 'en_validacion', revisado_at: new Date().toISOString(), comentarios_revisor: comentarios || null })
    .eq('id', id);
  if (error) return { ok: false as const, error: error.message };
  revalidatePath(RUTA);
  return { ok: true as const };
}

/**
 * En validación -> Aprobado. Solo el validador asignado (si hay uno) o
 * admin_th. Este es el paso que de verdad publica: crea/actualiza/anula en
 * documentos_proceso, genera código y versión, archiva la versión anterior,
 * reinicia confirmaciones de lectura y anuncia en el Feed -- toda la lógica
 * que antes vivía en el único paso "aprobar" de este flujo.
 */
export async function aprobarValidacion(id: string, comentarios?: string) {
  const perfil = await requerirAccesoModulo();
  if (!perfil) return { ok: false as const, error: 'No autorizado' };

  const supabase = createClient();
  const { data: solicitud, error: errSolicitud } = await supabase
    .from('solicitudes_documento')
    .select('id, proceso_id, documento_id, tipo_solicitud, nombre_documento, tipo_documento, archivo_propuesto_url, estado, validador_id, elaborado_por, revisado_por, ubicacion, formato')
    .eq('id', id)
    .maybeSingle();

  if (errSolicitud || !solicitud) return { ok: false as const, error: 'Solicitud no encontrada' };
  if (solicitud.estado !== 'en_validacion') return { ok: false as const, error: 'Esta solicitud no está en validación' };
  if (!estaAsignado(perfil, solicitud.validador_id as string | null)) {
    return { ok: false as const, error: 'No estás asignado como validador de esta solicitud' };
  }

  const { data: proceso } = await supabase.from('procesos_gestion').select('nombre, codigo').eq('id', solicitud.proceso_id as string).maybeSingle();

  // Documento publicado/actualizado en este ciclo de aprobación — si requiere confirmación, se
  // anuncia en el Feed al final con un link a la pantalla angosta de confirmación (punto 3.2).
  let documentoParaFeed: { id: string; nombre: string; requiereConfirmacion: boolean; esNuevo: boolean } | null = null;

  if (solicitud.tipo_solicitud === 'crear') {
    const codigo = await generarCodigoDocumento(supabase, perfil.empresa_id, solicitud.proceso_id as string, (proceso?.codigo as string) ?? null, solicitud.tipo_documento as string);
    const requiereConfirmacion = solicitud.tipo_documento === 'procedimiento' || solicitud.tipo_documento === 'politica';

    const { data: creado, error: errCrear } = await supabase
      .from('documentos_proceso')
      .insert({
        proceso_id: solicitud.proceso_id,
        codigo,
        nombre: solicitud.nombre_documento as string,
        tipo_documento: solicitud.tipo_documento as string,
        version_vigente: 'v001',
        estado: 'vigente',
        archivo_url: solicitud.archivo_propuesto_url,
        requiere_confirmacion: requiereConfirmacion,
        elaborado_por: solicitud.elaborado_por ?? null,
        revisado_por: solicitud.revisado_por ?? null,
        ubicacion: solicitud.ubicacion ?? null,
        formato: solicitud.formato ?? null,
        fecha_emision: hoyISO(),
      })
      .select('id')
      .single();
    if (errCrear) return { ok: false as const, error: errCrear.message };
    documentoParaFeed = { id: creado.id as string, nombre: solicitud.nombre_documento as string, requiereConfirmacion, esNuevo: true };
  } else if (solicitud.tipo_solicitud === 'actualizar') {
    const { data: documento } = await supabase
      .from('documentos_proceso')
      .select('id, nombre, version_vigente, archivo_url, requiere_confirmacion')
      .eq('id', solicitud.documento_id as string)
      .maybeSingle();
    if (!documento) return { ok: false as const, error: 'El documento ya no existe' };

    if (documento.archivo_url) {
      await supabase.from('documentos_historial_version').insert({
        documento_id: documento.id,
        version: documento.version_vigente,
        archivo_url: documento.archivo_url,
        resumen_cambio: null,
      });
    }

    const nuevaVersion = siguienteVersion(documento.version_vigente as string);
    const { error: errActualizar } = await supabase
      .from('documentos_proceso')
      .update({ version_vigente: nuevaVersion, archivo_url: solicitud.archivo_propuesto_url, updated_at: new Date().toISOString() })
      .eq('id', documento.id);
    if (errActualizar) return { ok: false as const, error: errActualizar.message };

    // Nueva versión = nuevo ciclo de difusión: las confirmaciones de la versión anterior ya no aplican.
    await supabase.from('confirmaciones_lectura').delete().eq('documento_id', documento.id);
    documentoParaFeed = { id: documento.id, nombre: documento.nombre, requiereConfirmacion: documento.requiere_confirmacion, esNuevo: false };
  } else {
    const { error: errAnular } = await supabase
      .from('documentos_proceso')
      .update({ estado: 'obsoleto' })
      .eq('id', solicitud.documento_id as string);
    if (errAnular) return { ok: false as const, error: errAnular.message };
  }

  const ahora = new Date().toISOString();
  const { error: errResolver } = await supabase
    .from('solicitudes_documento')
    .update({
      estado: 'aprobado',
      aprobador_id: perfil.colaborador_id,
      fecha_resolucion: ahora,
      comentarios_aprobador: comentarios || null,
      validado_at: ahora,
      comentarios_validador: comentarios || null,
    })
    .eq('id', id);
  if (errResolver) return { ok: false as const, error: errResolver.message };

  if (documentoParaFeed?.requiereConfirmacion) {
    await supabase.from('nexa_feed_publicaciones').insert({
      empresa_id: perfil.empresa_id,
      autor_id: perfil.usuario_id,
      tipo: 'anuncio',
      titulo: documentoParaFeed.esNuevo ? `Nuevo documento publicado: ${documentoParaFeed.nombre}` : `Documento actualizado: ${documentoParaFeed.nombre}`,
      contenido: `${proceso?.nombre ?? 'Un proceso'} publicó ${documentoParaFeed.esNuevo ? 'un nuevo documento' : 'una nueva versión'}. Confirma que lo leíste.`,
      tipo_adjunto: 'link',
      link_url: `/procesos-gestion/documentos/${documentoParaFeed.id}/confirmar`,
      link_preview_titulo: documentoParaFeed.nombre,
      link_preview_descripcion: 'Confirmar lectura',
    });
  }

  revalidatePath(RUTA);
  revalidatePath('/nexa/feed');
  return { ok: true as const };
}

/**
 * Rechaza una solicitud que está en revisión o en validación -- solo quien
 * esté asignado a ESA etapa (o admin_th). Deja registrado en qué etapa se
 * rechazó, además del campo compartido de resolución final.
 */
export async function rechazarSolicitud(id: string, comentarios?: string) {
  const perfil = await requerirAccesoModulo();
  if (!perfil) return { ok: false as const, error: 'No autorizado' };

  const supabase = createClient();
  const { data: s } = await supabase.from('solicitudes_documento').select('id, estado, revisor_id, validador_id').eq('id', id).maybeSingle();
  if (!s) return { ok: false as const, error: 'Solicitud no encontrada' };
  if (s.estado !== 'en_revision' && s.estado !== 'en_validacion') {
    return { ok: false as const, error: 'Esta solicitud no se puede rechazar en su estado actual' };
  }

  const enRevision = s.estado === 'en_revision';
  const asignadoId = (enRevision ? s.revisor_id : s.validador_id) as string | null;
  if (!estaAsignado(perfil, asignadoId)) {
    return { ok: false as const, error: `No estás asignado como ${enRevision ? 'revisor' : 'validador'} de esta solicitud` };
  }

  const ahora = new Date().toISOString();
  const cambiosBase = {
    estado: 'rechazado',
    aprobador_id: perfil.colaborador_id,
    fecha_resolucion: ahora,
    comentarios_aprobador: comentarios || null,
  };
  const cambios = enRevision
    ? { ...cambiosBase, revisado_at: ahora, comentarios_revisor: comentarios || null }
    : { ...cambiosBase, validado_at: ahora, comentarios_validador: comentarios || null };

  const { error } = await supabase.from('solicitudes_documento').update(cambios).eq('id', id);
  if (error) return { ok: false as const, error: error.message };
  revalidatePath(RUTA);
  return { ok: true as const };
}

export async function confirmarLectura(documentoId: string, comentario?: string) {
  const perfil = await requerirAccesoConfirmacion();
  if (!perfil) return { ok: false as const, error: 'No autorizado' };
  if (!perfil.colaborador_id) return { ok: false as const, error: 'Tu usuario no tiene una ficha de colaborador vinculada' };

  const supabase = createClient();
  const { error } = await supabase
    .from('confirmaciones_lectura')
    .upsert(
      { documento_id: documentoId, colaborador_id: perfil.colaborador_id, comentario: comentario || null, confirmado_at: new Date().toISOString() },
      { onConflict: 'documento_id,colaborador_id' }
    );
  if (error) return { ok: false as const, error: error.message };
  await otorgarPuntos(perfil.colaborador_id, PUNTOS_PROCESOS.confirmarLecturaDocumento, 'Confirmó lectura de un documento del SGC', perfil.usuario_id);
  revalidatePath(RUTA);
  revalidatePath(`${RUTA}/${documentoId}`);
  revalidatePath(`${RUTA}/${documentoId}/confirmar`);
  return { ok: true as const };
}
