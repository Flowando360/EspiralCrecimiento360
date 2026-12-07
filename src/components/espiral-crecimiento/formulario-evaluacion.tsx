'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { guardarBorrador, enviarValoracion } from '@/app/(dashboard)/espiral-crecimiento/evaluar/actions';
import { cn } from '@/lib/utils';
import { Check, ChevronDown, ChevronRight, ListChecks, Lock, Save, Send, X } from 'lucide-react';
import { EvidenciasItem } from '@/components/espiral-crecimiento/evidencias-item';
import type { EvidenciaVista } from '@/app/(dashboard)/espiral-crecimiento/evaluar/evidencias-actions';

const DESCRIPTORES_ESCALA = [
  { nota: 1, nombre: 'No cumple' },
  { nota: 2, nombre: 'En desarrollo' },
  { nota: 3, nombre: 'Cumple' },
  { nota: 4, nombre: 'Supera' },
  { nota: 5, nombre: 'Referente' },
];

interface Criterio {
  nivel: number;
  criterio: string;
}

type RespuestaPendiente = {
  evaluacionItemId: string;
  nota: number | null;
  noAplica: boolean;
  observacion?: string;
  resultadoReal?: string;
};

type Bloque =
  | 'competencias_organizacionales'
  | 'competencias_funcionales'
  | 'competencias_liderazgo'
  | 'roles_y_funciones'
  | 'cultura';

export interface ItemEvaluacion {
  id: string; // evaluacion_item id
  bloque: Bloque;
  titulo: string;
  descripcion: string | null;
  criterios?: Criterio[]; // solo si el ítem viene de una competencia con guía de valoración
}

const ETIQUETA_BLOQUE: Record<Bloque, { titulo: string; color: string }> = {
  competencias_organizacionales: { titulo: 'Competencias Organizacionales', color: 'text-flow-600' },
  competencias_funcionales: { titulo: 'Competencias Funcionales del Cargo', color: 'text-hacer' },
  competencias_liderazgo: { titulo: 'Competencias de Liderazgo', color: 'text-deber' },
  roles_y_funciones: { titulo: 'Roles y Funciones', color: 'text-saber' },
  cultura: { titulo: 'Cultura', color: 'text-ser' },
};

const ORDEN_BLOQUES = [
  'competencias_organizacionales',
  'competencias_funcionales',
  'competencias_liderazgo',
  'roles_y_funciones',
  'cultura',
] as const;

function promedio(valores: number[]): number | null {
  if (valores.length === 0) return null;
  return Math.round((valores.reduce((a, b) => a + b, 0) / valores.length) * 10) / 10;
}

export function FormularioEvaluacion({
  evaluacionTareaId,
  items,
  respuestasIniciales,
  evidenciasIniciales = {},
  enviadaEn,
}: {
  evaluacionTareaId: string;
  items: ItemEvaluacion[];
  respuestasIniciales: Record<string, { nota: number | null; noAplica?: boolean; observacion?: string; resultadoReal?: string }>;
  /** Evidencias ya adjuntas a cada ítem (con su enlace temporal de lectura). */
  evidenciasIniciales?: Record<string, EvidenciaVista[]>;
  /** Fecha de envío si la valoración ya fue enviada (solo lectura); null si sigue en borrador */
  enviadaEn: string | null;
}) {
  const [notas, setNotas] = useState<Record<string, number>>(
    Object.fromEntries(Object.entries(respuestasIniciales).filter(([, v]) => typeof v.nota === 'number').map(([k, v]) => [k, v.nota as number]))
  );
  // «No aplica»: no cuenta como cero, se excluye del promedio y pide una justificación breve.
  const [noAplica, setNoAplica] = useState<Record<string, boolean>>(
    Object.fromEntries(Object.entries(respuestasIniciales).filter(([, v]) => v.noAplica).map(([k]) => [k, true]))
  );
  const [observaciones, setObservaciones] = useState<Record<string, string>>(
    Object.fromEntries(Object.entries(respuestasIniciales).map(([k, v]) => [k, v.observacion ?? '']))
  );
  const [resultadosReales, setResultadosReales] = useState<Record<string, string>>(
    Object.fromEntries(Object.entries(respuestasIniciales).map(([k, v]) => [k, v.resultadoReal ?? '']))
  );
  // Autoguardado por lotes: lo que se marca mientras hay un envío en curso sale junto en el siguiente,
  // para que responder rápido no deje una fila de peticiones que se pierde al cerrar la página.
  const pendientes = useRef(new Map<string, RespuestaPendiente>());
  const envioEnCurso = useRef<Promise<void> | null>(null);
  const [autoguardado, setAutoguardado] = useState<'al_dia' | 'guardando' | 'error' | null>(null);
  const [guardados, setGuardados] = useState<Record<string, boolean>>({});
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [expandido, setExpandido] = useState<string | null>(null);
  const [enviada, setEnviada] = useState(Boolean(enviadaEn));
  const [fechaEnvio, setFechaEnvio] = useState<string | null>(enviadaEn);
  const [mensaje, setMensaje] = useState<{ tipo: 'ok' | 'error'; texto: string } | null>(null);
  const [accion, setAccion] = useState<'guardando' | 'enviando' | null>(null);
  // Al intentar enviar con algo pendiente, lo que falta se marca en rojo hasta completarlo.
  const [marcarPendientes, setMarcarPendientes] = useState(false);
  const barraRef = useRef<HTMLDivElement>(null);
  const [resumenAbierto, setResumenAbierto] = useState(false);
  const [soloFaltantes, setSoloFaltantes] = useState(false);
  const [bloquesAbiertos, setBloquesAbiertos] = useState<Record<string, boolean>>({}); // dentro del resumen
  const [plegados, setPlegados] = useState<Record<string, boolean>>({}); // en la lista de preguntas

  useEffect(() => {
    if (!resumenAbierto) return;
    const cerrar = (e: KeyboardEvent) => e.key === 'Escape' && setResumenAbierto(false);
    window.addEventListener('keydown', cerrar);
    return () => window.removeEventListener('keydown', cerrar);
  }, [resumenAbierto]);

  function respuestasActuales() {
    return items
      .filter((i) => typeof notas[i.id] === 'number' || noAplica[i.id])
      .map((i) => ({
        evaluacionItemId: i.id,
        nota: noAplica[i.id] ? null : (notas[i.id] as number),
        noAplica: Boolean(noAplica[i.id]),
        observacion: observaciones[i.id] || undefined,
        resultadoReal: resultadosReales[i.id] || undefined,
      }));
  }

  async function guardarAvance() {
    setMensaje(null);
    setAccion('guardando');
    try {
      await envioEnCurso.current;
      const res = await guardarBorrador({ evaluacionTareaId, respuestas: respuestasActuales() });
      if (res.ok) {
        pendientes.current.clear();
        setAutoguardado('al_dia');
        setErrores({});
        const hora = new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
        setMensaje({ tipo: 'ok', texto: `Avance guardado a las ${hora}. Puedes seguir después: aún no se ha enviado.` });
      } else {
        setMensaje({ tipo: 'error', texto: `No se pudo guardar: ${res.error}` });
      }
    } catch {
      setMensaje({ tipo: 'error', texto: 'No se pudo guardar. Revisa tu conexión y vuelve a intentar.' });
    } finally {
      setAccion(null);
    }
  }

  /** Qué le falta a un ítem para poder enviar, o null si ya está completo. */
  function pendienteDe(itemId: string): 'respuesta' | 'explicacion' | null {
    if (noAplica[itemId]) return (observaciones[itemId] ?? '').trim().length < 5 ? 'explicacion' : null;
    return typeof notas[itemId] === 'number' ? null : 'respuesta';
  }

  /** Lleva la ventana a un ítem o a un bloque, dejándolo justo debajo de la barra fija. */
  function irA(elementoId: string, bloque: Bloque) {
    setResumenAbierto(false);
    setPlegados((prev) => ({ ...prev, [bloque]: false }));
    // Se espera a que el bloque se despliegue y a que la barra tome su altura final.
    setTimeout(() => {
      const el = document.getElementById(elementoId);
      const barra = barraRef.current;
      if (!el || !barra) return;
      // Se mueve la ventana (scrollIntoView también correría la tarjeta, que recorta su contenido).
      const debajoDeLaBarra = (parseFloat(getComputedStyle(barra).top) || 0) + barra.offsetHeight + 8;
      window.scrollBy({ top: el.getBoundingClientRect().top - debajoDeLaBarra, behavior: 'smooth' });
    }, 50);
  }

  function irAlPrimerPendiente() {
    // En el mismo orden en que se ven en pantalla (por bloques).
    const primero = itemsPorBloque.flatMap((g) => g.items).find((i) => pendienteDe(i.id));
    if (primero) irA(`item-${primero.id}`, primero.bloque);
  }

  async function enviar() {
    if (items.some((i) => pendienteDe(i.id))) {
      setMarcarPendientes(true);
      setMensaje(null);
      irAlPrimerPendiente();
      return;
    }
    if (
      !confirm(
        'Vas a enviar tu valoración. Una vez enviada ya no podrás cambiar ninguna respuesta. ¿Quieres enviarla ahora?'
      )
    )
      return;
    setMensaje(null);
    setAccion('enviando');
    try {
      await envioEnCurso.current;
      const guardado = await guardarBorrador({ evaluacionTareaId, respuestas: respuestasActuales() });
      if (!guardado.ok) {
        setMensaje({ tipo: 'error', texto: `No se pudo guardar antes de enviar: ${guardado.error}` });
        return;
      }
      const res = await enviarValoracion({ evaluacionTareaId });
      if (res.ok) {
        setEnviada(true);
        setFechaEnvio(new Date().toISOString());
        setMensaje(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setMensaje({ tipo: 'error', texto: res.error });
      }
    } catch {
      setMensaje({ tipo: 'error', texto: 'No se pudo enviar. Revisa tu conexión y vuelve a intentar.' });
    } finally {
      setAccion(null);
    }
  }

  async function enviarPendientes() {
    while (pendientes.current.size > 0) {
      const lote = Array.from(pendientes.current.values());
      pendientes.current.clear();
      let error: string | null = null;
      try {
        const res = await guardarBorrador({ evaluacionTareaId, respuestas: lote });
        if (!res.ok) error = res.error;
      } catch {
        error = 'revisa tu conexión';
      }
      const ids = lote.map((r) => r.evaluacionItemId);
      setGuardados((prev) => ({ ...prev, ...Object.fromEntries(ids.map((id) => [id, !error])) }));
      setErrores((prev) => {
        const siguiente = { ...prev };
        for (const id of ids) {
          if (error) siguiente[id] = error;
          else delete siguiente[id];
        }
        return siguiente;
      });
      if (error) {
        // Se conservan para reintentar con el siguiente cambio o con «Guardar avance».
        for (const r of lote) if (!pendientes.current.has(r.evaluacionItemId)) pendientes.current.set(r.evaluacionItemId, r);
        setAutoguardado('error');
        return;
      }
    }
    setAutoguardado('al_dia');
  }

  function vaciarPendientes() {
    if (!envioEnCurso.current) {
      setAutoguardado('guardando');
      envioEnCurso.current = enviarPendientes().finally(() => {
        envioEnCurso.current = null;
      });
    }
    return envioEnCurso.current;
  }

  useEffect(() => {
    const avisar = (e: BeforeUnloadEvent) => {
      if (pendientes.current.size === 0 && !envioEnCurso.current) return;
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', avisar);
    return () => window.removeEventListener('beforeunload', avisar);
  }, []);

  /** `valor` es la nota de 1 a 5, o 'na' para «No aplica». */
  function guardar(itemId: string, valor: number | 'na') {
    if (enviada) return;
    const esNa = valor === 'na';
    if (esNa) {
      setNotas((prev) => {
        const { [itemId]: _quitada, ...resto } = prev;
        return resto;
      });
      setNoAplica((prev) => ({ ...prev, [itemId]: true }));
    } else {
      setNotas((prev) => ({ ...prev, [itemId]: valor }));
      setNoAplica((prev) => ({ ...prev, [itemId]: false }));
    }
    pendientes.current.set(itemId, {
      evaluacionItemId: itemId,
      nota: esNa ? null : valor,
      noAplica: esNa,
      observacion: observaciones[itemId] || undefined,
      resultadoReal: resultadosReales[itemId] || undefined,
    });
    vaciarPendientes();
  }

  const itemsPorBloque = ORDEN_BLOQUES.map((bloque) => ({
    bloque,
    items: items.filter((i) => i.bloque === bloque),
  })).filter((g) => g.items.length > 0);

  const subtotalesPorBloque = useMemo(
    () =>
      Object.fromEntries(
        itemsPorBloque.map(({ bloque, items: itemsBloque }) => [
          bloque,
          promedio(itemsBloque.map((i) => notas[i.id]).filter((n): n is number => typeof n === 'number')),
        ])
      ),
    [itemsPorBloque, notas]
  );

  const totalGeneral = useMemo(
    () => promedio(items.map((i) => notas[i.id]).filter((n): n is number => typeof n === 'number')),
    [items, notas]
  );
  const totalRespondidos = items.filter((i) => typeof notas[i.id] === 'number' || noAplica[i.id]).length;
  const totalNoAplica = items.filter((i) => noAplica[i.id]).length;

  const faltan = items.length - totalRespondidos;
  const sinExplicar = items.filter((i) => pendienteDe(i.id) === 'explicacion').length;

  return (
    <div className="space-y-6">
      {enviada && (
        <div role="status" className="rounded-lg border border-flow-200 bg-flow-50 p-4 flex items-start gap-2">
          <Lock size={16} className="text-flow-700 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-medium text-flow-700">
              Valoración enviada
              {fechaEnvio && !isNaN(Date.parse(fechaEnvio)) &&
                ` el ${new Date(fechaEnvio).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })}`}
              .
            </p>
            <p className="text-xs text-marmol-600">Ya no se pueden hacer cambios. Aquí puedes consultar lo que respondiste.</p>
          </div>
        </div>
      )}

      <div className="rounded-lg border border-marmol-200 bg-marmol-50 px-3 py-2 text-xs text-marmol-600">
        <span className="font-medium text-marmol-700">Cómo leer la escala: </span>
        {DESCRIPTORES_ESCALA.map((d) => (
          <span key={d.nota} className="mr-3 inline-block">
            <strong>{d.nota}</strong> {d.nombre}
          </span>
        ))}
        <span className="block mt-0.5 text-marmol-400">1 = no cumple lo esperado · 3 = cumple lo esperado para el cargo · 5 = es referente para los demás.</span>
        {!enviada && (
          <span className="block mt-1 text-marmol-500">
            Puedes parar y terminar después. «No aplica» no cuenta como cero y pide una breve explicación.
          </span>
        )}
      </div>

      {/* ── Barra fija compacta: avance y acciones. El detalle por bloque está en «Ver resumen». ── */}
      <div ref={barraRef} className="card sticky top-16 sm:top-[4.5rem] z-10 backdrop-blur bg-white/95 px-3 py-2 space-y-1.5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="h-9 w-9 shrink-0 rounded-full bg-flow-50 flex items-center justify-center" title="Promedio general">
              <span className="font-display text-sm font-bold text-flow-700">{totalGeneral ?? '—'}</span>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-marmol-800">
                {totalRespondidos} de {items.length} respondidos
              </p>
              <div className="mt-1 h-1.5 w-32 max-w-full overflow-hidden rounded-full bg-marmol-100">
                <div
                  className="h-full bg-crecimiento transition-all"
                  style={{ width: `${items.length ? Math.round((100 * totalRespondidos) / items.length) : 0}%` }}
                />
              </div>
            </div>
            {!enviada && autoguardado && autoguardado !== 'error' && (
              <p role="status" className={cn('text-xs font-medium', autoguardado === 'guardando' ? 'text-medio' : 'text-alto')}>
                {autoguardado === 'guardando' ? 'Guardando…' : 'Guardado ✓'}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setResumenAbierto(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-marmol-200 text-marmol-700 hover:border-flow-300 text-xs font-medium px-2.5 py-1.5 transition"
            >
              <ListChecks size={14} /> <span><span className="hidden sm:inline">Ver resumen</span><span className="sm:hidden">Resumen</span></span>
            </button>
            {!enviada && (
              <>
                <button
                  type="button"
                  onClick={guardarAvance}
                  disabled={accion !== null}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-flow-500 text-flow-700 hover:bg-flow-50 disabled:opacity-50 text-xs font-medium px-2.5 py-1.5 transition"
                >
                  <Save size={14} /> {accion === 'guardando' ? 'Guardando…' : <span>Guardar<span className="hidden sm:inline"> avance</span></span>}
                </button>
                <button
                  type="button"
                  onClick={enviar}
                  disabled={accion !== null}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-flow-500 hover:bg-flow-600 text-white disabled:opacity-50 text-xs font-medium px-2.5 py-1.5 transition"
                >
                  <Send size={14} /> {accion === 'enviando' ? 'Enviando…' : <span>Enviar<span className="hidden sm:inline"> valoración</span></span>}
                </button>
              </>
            )}
          </div>
        </div>

        {!enviada && marcarPendientes && faltan + sinExplicar > 0 && (
          <div role="alert" className="flex flex-wrap items-center gap-x-2 rounded-lg border border-bajo bg-red-50 px-2.5 py-1 text-xs text-bajo">
            <span>
              No se puede enviar:
              {faltan > 0 && ` ${faltan} sin responder`}
              {faltan > 0 && sinExplicar > 0 && ' y'}
              {sinExplicar > 0 && ` ${sinExplicar} «No aplica» sin explicar`} (en rojo).
            </span>
            <button type="button" onClick={irAlPrimerPendiente} className="font-medium underline">
              Ir al primero
            </button>
          </div>
        )}
        {!enviada && autoguardado === 'error' && (
          <p role="alert" className="text-xs font-medium text-bajo">
            Algunas respuestas no se guardaron. Pulsa «Guardar avance» para reintentar.
          </p>
        )}
        {mensaje && (
          <p role={mensaje.tipo === 'error' ? 'alert' : 'status'} className={cn('text-xs', mensaje.tipo === 'error' ? 'text-bajo' : 'text-alto')}>
            {mensaje.texto}
          </p>
        )}
      </div>

      {resumenAbierto && (
        <div className="fixed inset-0 z-[70] !m-0 flex items-start justify-center bg-black/40 p-3 sm:p-6" onClick={() => setResumenAbierto(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Resumen de la valoración"
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-full w-full max-w-lg flex-col overflow-hidden rounded-xl bg-white shadow-xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-marmol-100 px-4 py-3">
              <div>
                <p className="font-display text-base font-semibold text-marmol-900">Promedio general: {totalGeneral ?? '—'}</p>
                <p className="text-xs text-marmol-500">
                  {totalRespondidos} de {items.length} respondidos
                  {totalNoAplica > 0 && ` · ${totalNoAplica} «No aplica»`}
                </p>
              </div>
              <button type="button" autoFocus onClick={() => setResumenAbierto(false)} aria-label="Cerrar resumen" className="rounded-lg p-1.5 text-marmol-500 hover:bg-marmol-50">
                <X size={18} />
              </button>
            </div>

            {!enviada && (
              <label className="flex items-center gap-2 border-b border-marmol-100 px-4 py-2 text-sm text-marmol-700">
                <input type="checkbox" checked={soloFaltantes} onChange={(e) => setSoloFaltantes(e.target.checked)} />
                Ver solo lo que falta
              </label>
            )}

            <div className="overflow-y-auto">
              {soloFaltantes && !enviada && items.every((i) => !pendienteDe(i.id)) && (
                <p className="px-4 py-4 text-sm text-alto">No falta nada. Ya puedes enviar la valoración.</p>
              )}
              {itemsPorBloque.map(({ bloque, items: itemsBloque }) => {
                const faltanBloque = itemsBloque.filter((i) => pendienteDe(i.id)).length;
                const filtrando = soloFaltantes && !enviada;
                if (filtrando && faltanBloque === 0) return null;
                const abierto = filtrando || Boolean(bloquesAbiertos[bloque]);
                return (
                  <div key={bloque} className="border-b border-marmol-100 last:border-0">
                    <button
                      type="button"
                      aria-expanded={abierto}
                      onClick={() => setBloquesAbiertos((prev) => ({ ...prev, [bloque]: !prev[bloque] }))}
                      className="flex w-full items-center gap-2 px-4 py-2.5 text-left hover:bg-marmol-50"
                    >
                      {abierto ? <ChevronDown size={14} className="shrink-0" /> : <ChevronRight size={14} className="shrink-0" />}
                      <span className={cn('flex-1 text-sm font-medium', ETIQUETA_BLOQUE[bloque].color)}>{ETIQUETA_BLOQUE[bloque].titulo}</span>
                      <span className="text-sm font-semibold text-marmol-800">{subtotalesPorBloque[bloque] ?? '—'}</span>
                      <span className={cn('w-24 shrink-0 text-right text-xs', faltanBloque > 0 ? 'text-marmol-500' : 'text-alto')}>
                        {faltanBloque > 0 ? `faltan ${faltanBloque} de ${itemsBloque.length}` : `completo ✓`}
                      </span>
                    </button>
                    {abierto && (
                      <ul className="pb-2">
                        {itemsBloque
                          .filter((i) => !filtrando || pendienteDe(i.id))
                          .map((i) => {
                            const falta = pendienteDe(i.id);
                            return (
                              <li key={i.id}>
                                <button
                                  type="button"
                                  onClick={() => irA(`item-${i.id}`, bloque)}
                                  className="flex w-full items-start gap-3 px-4 py-1.5 pl-10 text-left text-xs hover:bg-flow-50"
                                >
                                  <span className="flex-1 text-marmol-700">{i.titulo}</span>
                                  <span className={cn('shrink-0 font-semibold', falta ? 'text-bajo' : 'text-marmol-800')}>
                                    {falta === 'respuesta' ? 'falta' : falta === 'explicacion' ? 'sin explicar' : noAplica[i.id] ? 'No aplica' : notas[i.id]}
                                  </span>
                                </button>
                              </li>
                            );
                          })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {itemsPorBloque.map(({ bloque, items: itemsBloque }) => (
        <div key={bloque}>
          <button
            type="button"
            id={`bloque-${bloque}`}
            aria-expanded={!plegados[bloque]}
            onClick={() => setPlegados((prev) => ({ ...prev, [bloque]: !prev[bloque] }))}
            className="mb-3 flex w-full items-center gap-1.5 text-left"
          >
            {plegados[bloque] ? <ChevronRight size={16} className="shrink-0 text-marmol-500" /> : <ChevronDown size={16} className="shrink-0 text-marmol-500" />}
            <h2 className={cn('flex-1 font-display text-sm font-bold uppercase tracking-wide', ETIQUETA_BLOQUE[bloque].color)}>
              {ETIQUETA_BLOQUE[bloque].titulo}
            </h2>
            <span className="shrink-0 text-xs text-marmol-400">
              {itemsBloque.filter((i) => typeof notas[i.id] === 'number' || noAplica[i.id]).length} de {itemsBloque.length} · Subtotal:{' '}
              <span className="font-semibold text-marmol-700">{subtotalesPorBloque[bloque] ?? '—'}</span>
            </span>
          </button>

          <div className={cn('card divide-y divide-marmol-100 overflow-hidden', plegados[bloque] && 'hidden')}>
            {itemsBloque.map((item) => {
              const nota = notas[item.id];
              const esNoAplica = Boolean(noAplica[item.id]);
              const valorVigente: number | 'na' | undefined = esNoAplica ? 'na' : nota;
              const criterioSeleccionado = item.criterios?.find((c) => c.nivel === nota);
              const estaExpandido = expandido === item.id;
              const pendiente = !enviada && marcarPendientes ? pendienteDe(item.id) : null;

              return (
                <div key={item.id} id={`item-${item.id}`} className={cn('p-4', pendiente && 'border-l-4 border-l-bajo bg-red-50')}>
                  {pendiente && (
                    <p className="mb-1.5 text-xs font-semibold text-bajo">
                      {pendiente === 'respuesta' ? 'Falta responder' : 'Falta explicar por qué no aplica'}
                    </p>
                  )}
                  <div className="flex items-start justify-between gap-4 flex-wrap sm:flex-nowrap">
                    <div className="min-w-0 basis-full sm:basis-0 sm:flex-1">
                      <h3 className="font-medium text-marmol-900 text-sm">{item.titulo}</h3>
                      {item.descripcion && (
                        <p className="text-xs text-marmol-500 mt-0.5">
                          {bloque === 'roles_y_funciones' ? `Resultado esperado: ${item.descripcion}` : item.descripcion}
                        </p>
                      )}
                    </div>

                    <div className="flex gap-1.5 shrink-0">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          title={`${n} · ${DESCRIPTORES_ESCALA[n - 1]?.nombre}`}
                          disabled={enviada}
                          onClick={() => {
                            guardar(item.id, n);
                            if (item.criterios) setExpandido(item.id);
                          }}
                          className={cn(
                            'h-8 w-8 rounded-lg border text-sm font-medium transition',
                            nota === n
                              ? 'border-flow-500 bg-flow-500 text-white'
                              : 'border-marmol-200 text-marmol-600 hover:border-flow-300'
                          )}
                        >
                          {n}
                        </button>
                      ))}
                      <button
                        type="button"
                        disabled={enviada}
                        title="Este criterio no aplica a esta persona o no se pudo observar. No cuenta como cero."
                        onClick={() => {
                          guardar(item.id, 'na');
                          setExpandido(item.id);
                        }}
                        className={cn(
                          'h-8 rounded-lg border px-2 text-xs font-medium transition',
                          noAplica[item.id]
                            ? 'border-marmol-500 bg-marmol-500 text-white'
                            : 'border-marmol-200 text-marmol-500 hover:border-marmol-400'
                        )}
                      >
                        No aplica
                      </button>
                    </div>
                  </div>

                  {bloque === 'roles_y_funciones' && (
                    <input
                      type="text"
                      placeholder="Resultado real observado…"
                      defaultValue={resultadosReales[item.id] ?? ''}
                      onChange={(e) => setResultadosReales((prev) => ({ ...prev, [item.id]: e.target.value }))}
                      onBlur={() => {
                        if (valorVigente) guardar(item.id, valorVigente);
                      }}
                      readOnly={enviada}
                      className="mt-2.5 w-full rounded-lg border border-marmol-200 px-3 py-1.5 text-sm read-only:bg-marmol-50"
                    />
                  )}

                  {/* Solo se muestra el criterio del nivel YA elegido — nunca los 5 a la vez */}
                  {criterioSeleccionado && (
                    <p className="mt-2.5 text-xs text-marmol-600 bg-flow-50 rounded-lg px-3 py-2">
                      <span className="font-medium text-flow-700">Nivel {criterioSeleccionado.nivel}: </span>
                      {criterioSeleccionado.criterio}
                    </p>
                  )}

                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <button
                      type="button"
                      onClick={() => setExpandido(estaExpandido ? null : item.id)}
                      className="text-xs text-marmol-400 hover:text-flow-600"
                    >
                      {estaExpandido ? 'Ocultar observación' : enviada ? 'Ver observación' : 'Agregar observación'}
                    </button>
                    {errores[item.id] && (
                      <span className="text-xs text-bajo">No se guardó: {errores[item.id]}. Vuelve a intentarlo.</span>
                    )}
                    {guardados[item.id] && (
                      <span className="text-xs text-alto flex items-center gap-1">
                        <Check size={11} /> Guardado
                      </span>
                    )}
                    <EvidenciasItem
                    tareaId={evaluacionTareaId}
                    itemId={item.id}
                    iniciales={evidenciasIniciales[item.id] ?? []}
                    bloqueado={enviada}
                    tieneRespuesta={typeof nota === 'number' || esNoAplica}
                    />
                  </div>

                  {(estaExpandido || pendiente === 'explicacion') && (
                    <textarea
                      onFocus={() => setExpandido(item.id)}
                      placeholder={esNoAplica ? '¿Por qué no aplica o no se pudo observar? (obligatorio)…' : 'Observación (opcional)…'}
                      defaultValue={observaciones[item.id] ?? ''}
                      onChange={(e) => setObservaciones((prev) => ({ ...prev, [item.id]: e.target.value }))}
                      onBlur={() => {
                        if (valorVigente) guardar(item.id, valorVigente);
                      }}
                      readOnly={enviada}
                      className="mt-2 w-full rounded-lg border border-marmol-200 p-2.5 text-sm read-only:bg-marmol-50"
                      rows={2}
                      autoFocus={estaExpandido}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
