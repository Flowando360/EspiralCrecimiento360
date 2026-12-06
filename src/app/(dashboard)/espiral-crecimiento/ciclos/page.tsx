import Link from 'next/link';
import { getPerfilActual } from '@/lib/supabase/get-perfil-actual';
import { createClient } from '@/lib/supabase/server';
import { EmptyState } from '@/components/ui/empty-state';
import { FormularioCrearCiclo } from '@/components/espiral-crecimiento/formulario-crear-ciclo';
import { diasHasta, formatearFecha } from '@/lib/utils';
import { BotonEliminarCiclo } from '@/components/espiral-crecimiento/boton-eliminar-ciclo';
import { CalendarClock } from 'lucide-react';

const ETIQUETA_ESTADO: Record<string, string> = {
  planeado: 'Planeado',
  abierto: 'Abierto',
  en_consolidacion: 'En consolidación',
  publicado: 'Publicado',
  cerrado: 'Cerrado',
};

export default async function CiclosPage() {
  const perfil = await getPerfilActual();
  if (!perfil) return null;

  const supabase = createClient();
  const { data: ciclos } = await supabase
    .from('ciclos_evaluacion')
    .select('id, nombre, fecha_apertura, fecha_cierre_respuestas, estado')
    .eq('empresa_id', perfil.empresa_id)
    .order('fecha_apertura', { ascending: false });

  // Cuántas evaluaciones tiene cada ciclo (para avisar qué se pierde al eliminarlo)
  const conteo = new Map<string, { total: number; conAvance: number }>();
  if (perfil.rol === 'admin_th' && ciclos && ciclos.length > 0) {
    const { data: evals } = await supabase
      .from('evaluaciones')
      .select('ciclo_id, porcentaje_avance')
      .in('ciclo_id', ciclos.map((c) => c.id));
    for (const e of evals ?? []) {
      const actual = conteo.get(e.ciclo_id as string) ?? { total: 0, conAvance: 0 };
      actual.total++;
      if ((e.porcentaje_avance ?? 0) > 0) actual.conAvance++;
      conteo.set(e.ciclo_id as string, actual);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-secundario">Ciclos de Crecimiento <span className="text-base font-normal text-marmol-400">(ciclos de evaluación de desempeño)</span></h1>
          <p className="text-sm text-marmol-500 mt-1">
            Hacer + Deber, semestral. Ser y Saber se verifican de forma continua.
            {perfil.rol === 'admin_th' && ' Para borrar un ciclo creado por error o de pruebas, usa el botón rojo «Eliminar ciclo» de su tarjeta.'}
          </p>
        </div>
        {perfil.rol === 'admin_th' && <FormularioCrearCiclo />}
      </div>

      {!ciclos || ciclos.length === 0 ? (
        <EmptyState
          icon={CalendarClock}
          titulo="Aún no se ha creado ningún ciclo"
          descripcion={
            perfil.rol === 'admin_th'
              ? 'Usa "Abrir nuevo ciclo" arriba para crear el primero.'
              : 'Talento Humano todavía no ha creado ningún Ciclo de Crecimiento.'
          }
        />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {ciclos.map((c) => (
            <div key={c.id} className="card p-5 hover:border-flow-300 transition space-y-3">
              <Link href={`/espiral-crecimiento/ciclos/${c.id}`} className="block">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display font-semibold text-secundario">{c.nombre}</h3>
                  <span className="text-xs rounded-full bg-flow-50 text-flow-700 px-2.5 py-0.5 font-medium">
                    {c.estado === 'abierto' && diasHasta(c.fecha_cierre_respuestas) < 0 ? 'Abierto · plazo vencido' : (ETIQUETA_ESTADO[c.estado] ?? c.estado)}
                  </span>
                </div>
                <p className="text-xs text-marmol-500">
                  {formatearFecha(c.fecha_apertura)} → {formatearFecha(c.fecha_cierre_respuestas)}
                </p>
              </Link>
              {perfil.rol === 'admin_th' && (
                <BotonEliminarCiclo
                  cicloId={c.id}
                  nombre={c.nombre}
                  totalEvaluaciones={conteo.get(c.id)?.total ?? 0}
                  conAvance={conteo.get(c.id)?.conAvance ?? 0}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
