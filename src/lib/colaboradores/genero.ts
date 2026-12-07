/** Género de la persona (opcional). Lo ven Talento Humano y la propia persona; no entra en valoraciones ni se envía a la IA. */
export const VALORES_GENERO = ['femenino', 'masculino', 'no_binario', 'prefiere_no_decir'] as const;
export type Genero = (typeof VALORES_GENERO)[number];

export const ETIQUETA_GENERO: Record<Genero, string> = {
  femenino: 'Femenino',
  masculino: 'Masculino',
  no_binario: 'No binario',
  prefiere_no_decir: 'Prefiere no decir',
};
