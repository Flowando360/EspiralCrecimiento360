// A propósito SIN 'use server': esta función firma cualquier ruta que reciba, así que solo la puede llamar
// código del servidor con rutas que la persona ya leyó con las reglas de la base.
import { createAdminClient } from '@/lib/supabase/server';

const BUCKET = 'evidencias-valoracion';

export interface EvidenciaVista {
  nombre: string;
  ruta: string;
  tipo: string;
  tamano: number;
  url: string | null;
}

/** Enlaces temporales de lectura. Se firman con el servicio porque ya se verificó en el servidor quién puede verlos. */
export async function firmarEvidencias(adjuntos: { nombre: string; ruta: string; tipo: string; tamano: number }[]): Promise<EvidenciaVista[]> {
  if (adjuntos.length === 0) return [];
  const admin = createAdminClient();
  return Promise.all(
    adjuntos.map(async (a) => {
      const { data } = await admin.storage.from(BUCKET).createSignedUrl(a.ruta, 3600);
      return { ...a, url: data?.signedUrl ?? null };
    })
  );
}
