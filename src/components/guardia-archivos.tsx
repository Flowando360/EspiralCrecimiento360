'use client';

import { useEffect, useState } from 'react';

/** El servidor (plan gratuito) rechaza envíos de más de 4,5 MB y la página se rompía sin explicación. */
const MAXIMO = 4 * 1024 * 1024;

/**
 * Frena, antes de enviarlos, los archivos que el servidor no va a poder recibir. Aplica a todos los
 * campos de archivo, salvo los marcados con `data-subida-directa` (suben directo al almacenamiento).
 */
export function GuardiaArchivos() {
  const [aviso, setAviso] = useState<string | null>(null);

  useEffect(() => {
    function revisar(e: Event) {
      const campo = e.target as HTMLInputElement | null;
      if (!campo || campo.type !== 'file' || campo.dataset.subidaDirecta !== undefined) return;
      const archivos = Array.from(campo.files ?? []);
      const total = archivos.reduce((suma, a) => suma + a.size, 0);
      if (total <= MAXIMO) {
        setAviso(null);
        return;
      }
      // Se limpia el campo y se evita que la pantalla alcance a enviar el archivo.
      campo.value = '';
      e.stopImmediatePropagation();
      const megas = (total / 1024 / 1024).toFixed(1).replace('.', ',');
      setAviso(
        `${archivos.length === 1 ? `«${archivos[0]!.name}» pesa` : 'Los archivos pesan'} ${megas} MB y el máximo es 4 MB. Comprímelo (por ejemplo, guárdalo como PDF de menor calidad) y vuelve a elegirlo.`
      );
    }
    window.addEventListener('change', revisar, true);
    return () => window.removeEventListener('change', revisar, true);
  }, []);

  if (!aviso) return null;

  return (
    <div role="alert" className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-md rounded-xl border border-bajo/30 bg-white shadow-lg p-4">
      <p className="text-sm text-marmol-800">{aviso}</p>
      <button type="button" onClick={() => setAviso(null)} className="mt-2 text-sm font-medium text-flow-700">
        Entendido
      </button>
    </div>
  );
}
