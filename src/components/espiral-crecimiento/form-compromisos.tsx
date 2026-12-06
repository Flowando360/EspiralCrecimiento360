'use client';

import { useState, useTransition } from 'react';
import { guardarCompromisos } from '@/app/(dashboard)/espiral-crecimiento/evaluaciones/[evaluacionId]/acuerdo/actions';
import { cn } from '@/lib/utils';

const CAMPO = 'w-full rounded-lg border border-marmol-200 px-3 py-2 text-sm disabled:bg-marmol-50 disabled:text-marmol-500';

export function FormCompromisos({
  evaluacionId,
  colaboradorInicial,
  empresaInicial,
  puedeEditar,
}: {
  evaluacionId: string;
  colaboradorInicial: string;
  empresaInicial: string;
  puedeEditar: boolean;
}) {
  const [mensaje, setMensaje] = useState<{ ok: boolean; texto: string } | null>(null);
  const [pending, startTransition] = useTransition();

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    setMensaje(null);
    startTransition(async () => {
      try {
        const res = await guardarCompromisos(datos);
        setMensaje(res.ok ? { ok: true, texto: 'Compromisos guardados.' } : { ok: false, texto: `No se pudo guardar: ${res.error}` });
      } catch {
        setMensaje({ ok: false, texto: 'No se pudo guardar. Revisa tu conexión y vuelve a intentar.' });
      }
    });
  }

  return (
    <form onSubmit={enviar} onChange={() => setMensaje(null)} className="card p-5 space-y-4">
      <input type="hidden" name="evaluacionId" value={evaluacionId} />
      <div>
        <label className="block text-sm font-medium text-marmol-700 mb-1" htmlFor="compromisos_colaborador">
          Compromisos del colaborador
        </label>
        <textarea
          id="compromisos_colaborador"
          name="compromisos_colaborador"
          defaultValue={colaboradorInicial}
          rows={3}
          disabled={!puedeEditar}
          className={CAMPO}
          placeholder="Qué se compromete a hacer el colaborador…"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-marmol-700 mb-1" htmlFor="compromisos_empresa">
          Compromisos de la empresa
        </label>
        <textarea
          id="compromisos_empresa"
          name="compromisos_empresa"
          defaultValue={empresaInicial}
          rows={3}
          disabled={!puedeEditar}
          className={CAMPO}
          placeholder="Qué se compromete a proveer/apoyar la empresa…"
        />
      </div>
      {puedeEditar && (
        <div className="flex items-center gap-3 flex-wrap">
          <button type="submit" disabled={pending} className="rounded-lg bg-flow-500 hover:bg-flow-600 disabled:opacity-60 text-white text-sm font-medium px-4 py-2 transition">
            {pending ? 'Guardando…' : 'Guardar compromisos'}
          </button>
          {mensaje && (
            <p role={mensaje.ok ? 'status' : 'alert'} className={cn('text-sm', mensaje.ok ? 'text-alto' : 'text-bajo')}>
              {mensaje.texto}
            </p>
          )}
        </div>
      )}
    </form>
  );
}
