'use client';

import { useRef, useState, useTransition } from 'react';
import { Paperclip, Trash2 } from 'lucide-react';
import { subirEvidenciaItem, eliminarEvidenciaItem } from '@/app/(dashboard)/espiral-crecimiento/evaluar/evidencias-actions';
import type { EvidenciaVista } from '@/lib/evidencias/firmar';

/** Evidencias que sustentan la nota de un ítem. Se pueden subir o quitar mientras la valoración siga en borrador. */
export function EvidenciasItem({
  tareaId,
  itemId,
  iniciales,
  bloqueado,
  tieneRespuesta,
}: {
  tareaId: string;
  itemId: string;
  iniciales: EvidenciaVista[];
  bloqueado: boolean;
  tieneRespuesta: boolean;
}) {
  const entrada = useRef<HTMLInputElement>(null);
  const [adjuntos, setAdjuntos] = useState<EvidenciaVista[]>(iniciales);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function subir() {
    const archivo = entrada.current?.files?.[0];
    if (!archivo) return;
    setError(null);
    const datos = new FormData();
    datos.set('tareaId', tareaId);
    datos.set('itemId', itemId);
    datos.set('archivo', archivo);
    startTransition(async () => {
      const res = await subirEvidenciaItem(datos);
      if (!res.ok) setError(res.error ?? 'No se pudo completar');
      else setAdjuntos(res.adjuntos);
      if (entrada.current) entrada.current.value = '';
    });
  }

  function quitar(ruta: string) {
    if (!confirm('¿Quitar esta evidencia?')) return;
    setError(null);
    startTransition(async () => {
      const res = await eliminarEvidenciaItem(tareaId, itemId, ruta);
      if (!res.ok) setError(res.error ?? 'No se pudo completar');
      else setAdjuntos(res.adjuntos);
    });
  }

  if (bloqueado && adjuntos.length === 0) return null;

  return (
    // «contents»: el botón queda en la misma línea que «Agregar observación» y la lista de adjuntos baja completa.
    <div className="contents">
      {adjuntos.length > 0 && (
        <ul className="order-last w-full space-y-1">
          {adjuntos.map((a) => (
            <li key={a.ruta} className="flex items-center gap-2 text-xs">
              <Paperclip size={12} className="text-marmol-400 shrink-0" />
              {a.url ? (
                <a href={a.url} target="_blank" rel="noreferrer" className="text-flow-700 hover:underline truncate">
                  {a.nombre}
                </a>
              ) : (
                <span className="text-marmol-600 truncate">{a.nombre}</span>
              )}
              <span className="text-marmol-400 shrink-0">{Math.max(1, Math.round(a.tamano / 1024))} KB</span>
              {!bloqueado && (
                <button type="button" disabled={pending} onClick={() => quitar(a.ruta)} aria-label={`Quitar ${a.nombre}`} className="text-marmol-300 hover:text-bajo disabled:opacity-40">
                  <Trash2 size={12} />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
      {!bloqueado && (
        <>
          <input
            ref={entrada}
            type="file"
            accept="image/jpeg,image/png,image/webp,application/pdf,.docx,.xlsx"
            disabled={pending || !tieneRespuesta}
            onChange={subir}
            className="hidden"
          />
          <button
            type="button"
            disabled={pending || !tieneRespuesta}
            onClick={() => entrada.current?.click()}
            title={tieneRespuesta ? 'Foto, PDF, Word o Excel que sustente la nota, hasta 4 MB (máximo 5).' : 'Elige primero la nota para poder adjuntar evidencia.'}
            className="inline-flex items-center gap-1 text-xs text-marmol-400 hover:text-flow-600 disabled:opacity-50 disabled:hover:text-marmol-400"
          >
            <Paperclip size={12} /> {pending ? 'Subiendo…' : 'Adjuntar evidencia'}
          </button>
        </>
      )}
      {error && <p className="w-full text-xs text-bajo">{error}</p>}
    </div>
  );
}
