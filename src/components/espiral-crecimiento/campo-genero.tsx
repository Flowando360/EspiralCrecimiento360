import { ETIQUETA_GENERO, VALORES_GENERO } from '@/lib/colaboradores/genero';

export function CampoGenero({ valor, onCambio }: { valor: string; onCambio: (v: string) => void }) {
  return (
    <div>
      <label className="block text-xs text-marmol-500 mb-1" htmlFor="genero">Género (opcional)</label>
      <select id="genero" value={valor} onChange={(e) => onCambio(e.target.value)} className="w-full rounded-lg border border-marmol-200 px-2.5 py-1.5 text-sm">
        <option value="">Sin registrar</option>
        {VALORES_GENERO.map((g) => (
          <option key={g} value={g}>{ETIQUETA_GENERO[g]}</option>
        ))}
      </select>
      <p className="text-[13px] text-marmol-400 mt-1">Solo lo ven Talento Humano y la propia persona. No influye en las valoraciones.</p>
    </div>
  );
}
