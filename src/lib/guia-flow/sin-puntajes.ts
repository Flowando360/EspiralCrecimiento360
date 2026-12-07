/**
 * El Ser se describe, no se califica. Los resúmenes generados antes de esa decisión traen notas como
 * «(5/5)»: se quitan al mostrarlos, sin modificar lo guardado.
 */
export function sinPuntajes<T extends string | null | undefined>(texto: T): T {
  if (!texto) return texto;
  // Solo entre paréntesis: quitar una nota suelta dejaría la frase coja.
  return texto.replace(/[ \t]*\([^()\n]{0,25}?\b[1-5](?:[.,]\d)?\s*\/\s*5[^()\n]{0,10}?\)/g, '') as T;
}
