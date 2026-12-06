'use client';

import { useState, useTransition } from 'react';
import { firmarAcuerdo } from '@/app/(dashboard)/espiral-crecimiento/evaluaciones/[evaluacionId]/acuerdo/actions';
import { cn, formatearFecha } from '@/lib/utils';
import { CheckCircle2, Circle } from 'lucide-react';

export function FirmaAcuerdo({
  evaluacionId,
  parte,
  titulo,
  firmadoInicial,
  fechaInicial,
  puedeFirmar,
}: {
  evaluacionId: string;
  parte: 'colaborador' | 'lider';
  titulo: string;
  firmadoInicial: boolean;
  fechaInicial: string | null;
  puedeFirmar: boolean;
}) {
  const [firmado, setFirmado] = useState(firmadoInicial);
  const [fecha, setFecha] = useState(fechaInicial);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function alternar() {
    const nuevoValor = !firmado;
    setFirmado(nuevoValor);
    setFecha(nuevoValor ? new Date().toISOString() : null);
    setError(null);
    startTransition(async () => {
      const res = await firmarAcuerdo({ evaluacionId, parte, firmado: nuevoValor });
      if (!res.ok) {
        // revertir si no se pudo guardar (ej. no autorizado)
        setFirmado(!nuevoValor);
        setFecha(fechaInicial);
        setError(`No se pudo guardar la firma: ${res.error}`);
      }
    });
  }

  return (
    <div className="card p-4 flex items-start gap-3">
      <span className="mt-0.5" aria-hidden="true">
        {firmado ? <CheckCircle2 size={20} className="text-alto" /> : <Circle size={20} className="text-marmol-300" />}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-medium text-marmol-800">{titulo}</p>
        <p className="text-xs text-marmol-400">{firmado && fecha ? `Firmado el ${formatearFecha(fecha)}` : 'Pendiente de firma'}</p>
        {puedeFirmar && (
          <button
            type="button"
            disabled={pending}
            onClick={alternar}
            className={cn(
              'mt-2 rounded-lg text-xs font-medium px-3 py-1.5 transition disabled:opacity-60',
              firmado ? 'border border-marmol-200 text-marmol-600 hover:bg-marmol-50' : 'bg-flow-500 hover:bg-flow-600 text-white'
            )}
          >
            {firmado ? 'Quitar firma' : 'Firmar'}
          </button>
        )}
        {error && <p role="alert" className="text-xs text-bajo mt-1">{error}</p>}
      </div>
    </div>
  );
}
