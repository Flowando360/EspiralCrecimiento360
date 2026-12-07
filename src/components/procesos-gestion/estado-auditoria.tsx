'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { cambiarEstadoAuditoria } from '@/app/(dashboard)/procesos-gestion/auditorias/actions';

/** Avanza la auditoría: Planeada → En curso → Cerrada (y se puede reabrir). */
export function EstadoAuditoria({ auditoriaId, estado, hallazgosAbiertos }: { auditoriaId: string; estado: 'planeada' | 'en_curso' | 'cerrada'; hallazgosAbiertos: number }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function pasarA(nuevo: 'en_curso' | 'cerrada') {
    if (
      nuevo === 'cerrada' &&
      hallazgosAbiertos > 0 &&
      !window.confirm(`Quedan ${hallazgosAbiertos} hallazgo(s) sin cerrar; seguirán su trámite en el tablero. ¿Cerrar la auditoría?`)
    )
      return;
    setError(null);
    startTransition(async () => {
      const res = await cambiarEstadoAuditoria(auditoriaId, nuevo);
      if (res.ok) router.refresh();
      else setError(res.error);
    });
  }

  const primario = 'rounded-lg bg-flow-500 hover:bg-flow-600 disabled:opacity-50 text-white text-sm font-medium px-4 py-2';
  const secundario = 'rounded-lg border border-marmol-200 hover:bg-marmol-50 disabled:opacity-50 text-marmol-700 text-sm font-medium px-4 py-2';

  return (
    <div className="flex items-center gap-2 flex-wrap mt-3">
      {estado === 'planeada' && (
        <button type="button" disabled={pending} onClick={() => pasarA('en_curso')} className={primario}>
          Iniciar auditoría
        </button>
      )}
      {estado === 'en_curso' && (
        <button type="button" disabled={pending} onClick={() => pasarA('cerrada')} className={primario}>
          Cerrar auditoría
        </button>
      )}
      {estado === 'cerrada' && (
        <button type="button" disabled={pending} onClick={() => pasarA('en_curso')} className={secundario}>
          Reabrir auditoría
        </button>
      )}
      {error && <p role="alert" className="text-sm text-bajo">{error}</p>}
    </div>
  );
}
