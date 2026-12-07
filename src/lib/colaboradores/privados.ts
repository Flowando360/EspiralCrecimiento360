import type { createClient } from '@/lib/supabase/server';

/**
 * Datos delicados de la ficha (salario, documento, afiliaciones y contrato). La base solo los entrega por la
 * vista `v_colaboradores_datos_privados`: a Talento Humano los de su empresa y a cada persona los suyos.
 * Al resto la vista no le devuelve filas.
 */
type Supabase = ReturnType<typeof createClient>;

export const VISTA_PRIVADA = 'v_colaboradores_datos_privados';

export interface DatosPrivados {
  id: string;
  salario: number | null;
  numero_documento: string | null;
  eps: string | null;
  arl: string | null;
  afp: string | null;
  caja_compensacion: string | null;
  contrato_url: string | null;
}

/** Datos delicados por id de persona; vacío para quien no puede verlos. */
export async function datosPrivados(supabase: Supabase, filtro: { id: string } | { empresaId: string }): Promise<Map<string, DatosPrivados>> {
  const base = supabase.from(VISTA_PRIVADA).select('id, salario, numero_documento, eps, arl, afp, caja_compensacion, contrato_url');
  const { data } = await ('id' in filtro ? base.eq('id', filtro.id) : base.eq('empresa_id', filtro.empresaId));
  return new Map(((data ?? []) as DatosPrivados[]).map((d) => [d.id, d]));
}
