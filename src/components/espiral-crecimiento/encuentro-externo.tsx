'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { configurarEncuentroExterno } from '@/app/(dashboard)/espiral-crecimiento/externos/actions';

export function EncuentroExterno({
  colaboradorId,
  participa,
  evaluadorId,
  responsableId,
  personas,
}: {
  colaboradorId: string;
  participa: boolean;
  evaluadorId: string | null;
  responsableId: string | null;
  personas: { id: string; nombre: string }[];
}) {
  const router = useRouter();
  const [activo, setActivo] = useState(participa);
  const [evaluador, setEvaluador] = useState(evaluadorId ?? '');
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState<string | null>(null);
  const responsable = personas.find((p) => p.id === responsableId)?.nombre;

  async function guardar() {
    setGuardando(true);
    setMensaje(null);
    const r = await configurarEncuentroExterno({ colaboradorId, participa: activo, evaluadorId: evaluador || null });
    setGuardando(false);
    setMensaje(
      !r.ok
        ? r.error
        : activo
          ? 'Guardado. Ahora ve a Ciclos, abre el ciclo y genera su Encuentro («Un colaborador»).'
          : 'Guardado. No se incluirá en los próximos ciclos.'
    );
    router.refresh();
  }

  return (
    <section className="card p-5 space-y-3">
      <h2 className="font-display font-semibold text-secundario">Encuentro de Crecimiento</h2>
      <label className="flex items-start gap-2 text-sm text-marmol-700">
        <input type="checkbox" className="mt-1" checked={activo} onChange={(e) => setActivo(e.target.checked)} />
        <span>
          Participa en el Encuentro de Crecimiento
          <span className="block text-xs text-marmol-500">
            Hace su autoevaluación y la evalúa una persona de la empresa. Sin pares, y sin sumar en los indicadores de personal.
          </span>
        </span>
      </label>
      {activo && (
        <label className="block text-xs text-marmol-500">
          Quién le evalúa
          <select value={evaluador} onChange={(e) => setEvaluador(e.target.value)} className="mt-1 w-full rounded-lg border border-marmol-200 px-3 py-2 text-sm text-marmol-800">
            <option value="">{responsable ? `Su responsable: ${responsable}` : 'Selecciona una persona…'}</option>
            {personas.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nombre}
              </option>
            ))}
          </select>
        </label>
      )}
      <div className="flex items-center gap-3 flex-wrap">
        <button type="button" onClick={guardar} disabled={guardando} className="rounded-lg bg-flow-500 hover:bg-flow-600 text-white text-sm font-medium px-4 py-2 disabled:opacity-50">
          {guardando ? 'Guardando…' : 'Guardar'}
        </button>
        {mensaje && <p className="text-xs text-marmol-600">{mensaje}</p>}
      </div>
    </section>
  );
}
