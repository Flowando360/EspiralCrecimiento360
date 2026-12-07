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

/** Mientras la migración 0148 no esté aplicada la vista no existe y los datos siguen en la tabla. */
export async function fuentePrivada(supabase: Supabase): Promise<typeof VISTA_PRIVADA> {
  const { error } = await supabase.from(VISTA_PRIVADA).select('id').limit(1);
  return (error ? 'colaboradores' : VISTA_PRIVADA) as typeof VISTA_PRIVADA;
}

/** Datos delicados por id de persona; vacío para quien no puede verlos. */
export async function datosPrivados(supabase: Supabase, filtro: { id: string } | { empresaId: string }): Promise<Map<string, DatosPrivados>> {
  const fuente = await fuentePrivada(supabase);
  const base = supabase.from(fuente).select('id, salario, numero_documento, eps, arl, afp, caja_compensacion, contrato_url');
  const { data } = await ('id' in filtro ? base.eq('id', filtro.id) : base.eq('empresa_id', filtro.empresaId));
  return new Map(((data ?? []) as DatosPrivados[]).map((d) => [d.id, d]));
}
