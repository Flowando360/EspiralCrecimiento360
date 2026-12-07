import { createAdminClient, createClient } from '@/lib/supabase/server';

const UNA_HORA_EN_SEGUNDOS = 60 * 60;

/**
 * Igual que arriba pero para adjuntos del feed corporativo (bucket privado
 * "feed-adjuntos"): documentos, video o imagen destacada de un comunicado.
 */
export async function obtenerUrlFirmadaFeedAdjunto(path: string | null): Promise<string | null> {
  if (!path) return null;

  const supabase = createClient();
  const { data, error } = await supabase.storage
    .from('feed-adjuntos')
    .createSignedUrl(path, UNA_HORA_EN_SEGUNDOS);

  if (error || !data) return null;
  return data.signedUrl;
}

/**
 * Igual que arriba pero para documentos del colaborador (bucket privado
 * "documentos-colaborador"): hoja de vida y contrato. La ruta de cada
 * archivo trae el tipo ("hoja-vida" o "contrato") como tercer segmento, así
 * que Storage aplica una regla de lectura más estricta para el contrato
 * (excluye al líder, por el salario).
 */
export async function obtenerUrlFirmadaDocumentoColaborador(path: string | null): Promise<string | null> {
  if (!path) return null;

  const supabase = createClient();
  const { data, error } = await supabase.storage
    .from('documentos-colaborador')
    .createSignedUrl(path, UNA_HORA_EN_SEGUNDOS);

  if (error || !data) return null;
  return data.signedUrl;
}

/**
 * Hoja de vida de un candidato de Reclutamiento y Selección (bucket privado "hojas-vida-candidatos").
 * Se firma con la clave de servicio para que también la abra el líder evaluador (el almacenamiento solo
 * da lectura a admin_th). SOLO llamar con la ruta de un candidato que la persona ya leyó con las reglas
 * de la base (eso garantiza que se lo asignaron), y se exige que el archivo sea de su misma empresa.
 */
export async function obtenerUrlFirmadaHojaVidaCandidato(path: string | null, empresaId: string): Promise<string | null> {
  if (!path || !path.startsWith(`${empresaId}/`)) return null;

  const { data, error } = await createAdminClient().storage
    .from('hojas-vida-candidatos')
    .createSignedUrl(path, UNA_HORA_EN_SEGUNDOS);

  if (error || !data) return null;
  return data.signedUrl;
}

/**
 * Documento del módulo de Procesos (bucket privado "documentos-procesos").
 * Cualquier colaborador de la empresa puede leer la carpeta "vigentes"
 * (ver 0076) — se usa tanto en la ficha administrativa del documento como en
 * la pantalla angosta de confirmación de lectura abierta a todos los roles.
 */
export async function obtenerUrlFirmadaDocumentoProceso(path: string | null): Promise<string | null> {
  if (!path) return null;

  const supabase = createClient();
  const { data, error } = await supabase.storage
    .from('documentos-procesos')
    .createSignedUrl(path, UNA_HORA_EN_SEGUNDOS);

  if (error || !data) return null;
  return data.signedUrl;
}
