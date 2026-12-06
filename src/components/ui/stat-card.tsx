import { cn } from '@/lib/utils';
import { Info, type LucideIcon } from 'lucide-react';

export function StatCard({
  label,
  value,
  hint,
  info,
  icon: Icon,
  tono = 'neutral',
  destacado = false,
}: {
  label: string;
  value: string | number;
  hint?: string;
  /** Explicación del indicador: qué mide, cómo se calcula y qué implica un valor alto o bajo. Se ve al pasar el cursor o enfocar la «i». */
  info?: string;
  icon?: LucideIcon;
  tono?: 'neutral' | 'alto' | 'medio' | 'bajo' | 'flow';
  /** Resalta la tarjeta (borde de color y cifra más grande) cuando el indicador pide atención. */
  destacado?: boolean;
}) {
  const tonos: Record<string, string> = {
    neutral: 'text-secundario',
    alto: 'text-alto',
    medio: 'text-medio',
    bajo: 'text-bajo',
    flow: 'text-flow-600',
  };

  return (
    <div
      className={cn(
        'card p-4 relative',
        destacado && 'border-l-4',
        destacado && tono === 'bajo' && 'border-l-bajo bg-bajo/5',
        destacado && tono === 'medio' && 'border-l-medio bg-medio/5'
      )}
    >
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-medium text-marmol-500 flex items-center gap-1">
          {label}
          {info && (
            <span className="group inline-flex">
              <button type="button" aria-label={`¿Qué mide «${label}»?`} className="text-marmol-300 hover:text-flow-600 focus:text-flow-600 outline-none">
                <Info size={12} />
              </button>
              <span
                role="tooltip"
                className="pointer-events-none absolute inset-x-2 top-10 z-20 rounded-lg bg-secundario text-white text-[11px] font-normal leading-snug p-2.5 shadow-lg hidden group-hover:block group-focus-within:block"
              >
                {info}
              </span>
            </span>
          )}
        </p>
        {Icon && <Icon size={16} className="text-marmol-300" />}
      </div>
      <p className={cn('font-display font-semibold', destacado ? 'text-3xl' : 'text-2xl', tonos[tono])}>{value}</p>
      {hint && <p className="text-xs text-marmol-400 mt-1">{hint}</p>}
    </div>
  );
}
