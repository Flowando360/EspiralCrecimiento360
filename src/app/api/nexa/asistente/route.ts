import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { getPerfilActual } from '@/lib/supabase/get-perfil-actual';
import { formatearFecha, hoyISO } from '@/lib/utils';
import { glosario } from '@/content/ayuda/glosario';
import { MODULOS } from '@/content/ayuda';
import { recuperarParaIA } from '@/content/ayuda/buscador';

/** Conocimiento base de la metodología y la plataforma (informe de pruebas, hallazgo 4.21). */
const INTRO_PLATAFORMA =
  'Metodología de la plataforma: se acompaña a cada persona en cuatro dimensiones — Ser (talentos y propósito, con la Guía del Flow), Saber (cumplimiento de los requisitos del cargo), Hacer (desempeño en comportamientos observables) y Deber (cumplimiento cultural y de responsabilidades). Hacer y Deber se valoran por ciclo en el Encuentro de Crecimiento (equivale a la evaluación de desempeño 360°) con escala de 1 a 5. Glosario de la plataforma:';
const CONOCIMIENTO_PLATAFORMA = [INTRO_PLATAFORMA, ...glosario.map((t) => `- ${t.termino}: ${t.definicion}`)].join('\n');

/** Mapa de todas las pantallas del aplicativo con su ruta, para que Gino sepa dónde se hace cada cosa. */
const MAPA_APLICATIVO = MODULOS.filter((m) => m.slug !== 'proveedor')
  .map((m) => `${m.titulo}:\n` + m.paginas.map((p) => `  - ${p.titulo} (${p.ruta})`).join('\n'))
  .join('\n');

/** Fragmentos del manual, FAQ y glosario más relacionados con la pregunta (el manual completo no cabe en cada consulta). */
function fragmentosDelManual(pregunta: string): string {
  const hallazgos = recuperarParaIA(pregunta, 8);
  if (hallazgos.length === 0) return '';
  return hallazgos.map((h) => `--- ${h.titulo} (${h.tipo === 'manual' ? 'manual' : h.tipo === 'faq' ? 'pregunta frecuente' : 'glosario'}) ---\n${h.texto.slice(0, 3000)}`).join('\n\n');
}

/**
 * Respuesta de respaldo cuando la IA no está disponible (sin saldo, sin clave o caída del servicio):
 * Gino contesta con lo más parecido del manual y las preguntas frecuentes, sin gastar IA.
 */
function respuestaDesdeManual(pregunta: string): string {
  const hallazgos = recuperarParaIA(pregunta, 4);
  if (hallazgos.length === 0) {
    return 'Ahora mismo no puedo responder con IA y no encontré nada parecido en el manual. Búscalo en el Centro de Ayuda o consulta con Talento Humano.';
  }
  const principales = hallazgos.slice(0, 2);
  const otros = hallazgos.slice(2).map((h) => `• ${h.titulo}`).join('\n');
  return (
    'Mi parte de IA no está disponible en este momento, pero esto es lo que dice el manual:\n\n' +
    principales.map((h) => `${h.titulo}\n${h.texto.slice(0, 1600)}`).join('\n\n———\n\n') +
    (otros ? `\n\nTambién te puede servir:\n${otros}` : '') +
    '\n\n(Búscalo completo en el Centro de Ayuda.)'
  );
}

const ROL_EN_PALABRAS: Record<string, string> = {
  admin_th: 'de Talento Humano',
  lider: 'líder de un equipo',
  colaborador: 'colaborador (ve solo lo suyo)',
  gerencia: 'de gerencia (consulta resultados agregados)',
  auditor_externo: 'auditor externo (solo consulta evidencia)',
};

type SupabaseServerClient = ReturnType<typeof createClient>;

/**
 * RAG básico por búsqueda de texto completo de Postgres (sin embeddings —
 * ver 0035_nexa_documentos_politica.sql para la justificación de escala).
 * Si la búsqueda no encuentra nada (p. ej. la pregunta no comparte
 * palabras con ningún documento), cae a los 2 documentos activos más
 * recientes en vez de dejar al asistente sin ningún contexto documental.
 */
async function buscarDocumentosRelevantes(supabase: SupabaseServerClient, empresaId: string, pregunta: string) {
  const { data: porBusqueda } = await supabase
    .from('nexa_documentos_politica')
    .select('titulo, contenido')
    .eq('empresa_id', empresaId)
    .eq('activo', true)
    .textSearch('contenido', pregunta, { type: 'websearch', config: 'spanish' })
    .limit(3);

  if (porBusqueda && porBusqueda.length > 0) return porBusqueda;

  const { data: recientes } = await supabase
    .from('nexa_documentos_politica')
    .select('titulo, contenido')
    .eq('empresa_id', empresaId)
    .eq('activo', true)
    .order('created_at', { ascending: false })
    .limit(2);

  return recientes ?? [];
}

/**
 * Asistente de IA de Nexa: responde dudas normativas y de procedimiento
 * (SST, políticas internas) entrenado con el contexto de la empresa.
 *
 * Requiere ANTHROPIC_API_KEY configurada. Si no está presente, responde con
 * un mensaje de configuración pendiente en lugar de fallar silenciosamente.
 */
export async function POST(req: NextRequest) {
  const perfil = await getPerfilActual();
  if (!perfil) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }

  const { pregunta } = await req.json();
  if (!pregunta || typeof pregunta !== 'string') {
    return NextResponse.json({ error: 'Pregunta inválida' }, { status: 400 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  let respuesta: string;

  if (!apiKey) {
    respuesta = respuestaDesdeManual(pregunta);
  } else {
    try {
      const supabaseContexto = createClient();
      const [{ data: empresa }, { data: identidad }, { data: elementos }, documentosRelevantes, { data: ciclos }] = await Promise.all([
        supabaseContexto.from('empresas').select('nombre').eq('id', perfil.empresa_id).maybeSingle(),
        supabaseContexto
          .from('empresa_identidad')
          .select('proposito_superior, declaracion_creencias, vision')
          .eq('empresa_id', perfil.empresa_id)
          .maybeSingle(),
        supabaseContexto
          .from('empresa_identidad_elementos')
          .select('tipo, nombre, descripcion')
          .eq('empresa_id', perfil.empresa_id)
          .order('orden'),
        buscarDocumentosRelevantes(supabaseContexto, perfil.empresa_id, pregunta),
        // Solo fechas del ciclo (dato de la empresa). A la IA no se le envían datos personales: ni líder, ni notas.
        supabaseContexto
          .from('ciclos_evaluacion')
          .select('nombre, fecha_cierre_respuestas')
          .eq('empresa_id', perfil.empresa_id)
          .eq('estado', 'abierto')
          .gte('fecha_cierre_respuestas', hoyISO())
          .order('fecha_cierre_respuestas'),
      ]);

      const contextoCiclos =
        `

Hoy es ${formatearFecha(hoyISO())}. ` +
        (ciclos && ciclos.length > 0
          ? `Encuentros de Crecimiento abiertos: ${ciclos.map((c) => `«${c.nombre}», se responde hasta el ${formatearFecha(c.fecha_cierre_respuestas)}`).join('; ')}.`
          : 'No hay ningún Encuentro de Crecimiento abierto.') +
        ' No tienes datos personales de quien pregunta (quién es su líder, sus notas, sus fechas): si los pide, dile que los vea en Mi Perfil o los consulte con Talento Humano.';

      const nombreEmpresa = empresa?.nombre ?? 'la empresa';
      const principios = (elementos ?? []).filter((e) => e.tipo === 'principio');
      const valores = (elementos ?? []).filter((e) => e.tipo === 'valor');

      const bloquesContexto: string[] = [];
      if (identidad?.proposito_superior) bloquesContexto.push(`Propósito superior: ${identidad.proposito_superior}`);
      if (identidad?.vision) bloquesContexto.push(`Visión: ${identidad.vision}`);
      if (identidad?.declaracion_creencias) bloquesContexto.push(`En lo que cree la organización: ${identidad.declaracion_creencias}`);
      if (principios.length > 0) {
        bloquesContexto.push(`Principios: ${principios.map((p) => p.nombre).join(', ')}`);
      }
      if (valores.length > 0) {
        bloquesContexto.push(`Valores: ${valores.map((v) => v.nombre).join(', ')}`);
      }

      const contextoIdentidad =
        bloquesContexto.length > 0
          ? `\n\nContexto de identidad organizacional de ${nombreEmpresa} (úsalo como referencia para que tus respuestas estén alineadas con esto, sin repetirlo textualmente salvo que te lo pidan):\n${bloquesContexto.join('\n')}`
          : '';

      const contextoDocumentos =
        documentosRelevantes.length > 0
          ? `\n\nFragmentos de documentos propios de ${nombreEmpresa} que pueden ser relevantes para esta pregunta (cítalos si los usas; si no responden la pregunta, ignóralos):\n` +
            documentosRelevantes.map((d) => `--- ${d.titulo} ---\n${d.contenido.slice(0, 4000)}`).join('\n\n')
          : '';

      const fragmentosManual = fragmentosDelManual(pregunta);
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: process.env.ANTHROPIC_MODEL_GINO || 'claude-sonnet-5-5',
          max_tokens: 3000,
          system:
            `Eres Gino, el asistente y amigo de las personas de ${nombreEmpresa} dentro de Espiral de Crecimiento 360° (la plataforma de Talento Humano para acompañar el crecimiento de cada persona en cuatro dimensiones: Ser, Saber, Hacer y Deber). Hablas en español, con tuteo, cercano, cálido y sin tecnicismos, como un compañero que apoya; presentas tu nombre solo si te lo preguntan. Si alguien pregunta cómo usar una pantalla de la plataforma, oriéntalo con pasos simples y recuérdale que tu botón flotante (esquina inferior derecha) abre la ayuda de la pantalla donde está. Respondes dudas sobre SST, políticas internas y procedimientos de forma breve, clara y práctica, basándote en los fragmentos de documentos propios que se te den como contexto cuando existan. Si la pregunta es normativa/de procedimiento y NO tienes ningún fragmento relevante en el contexto, dilo explícitamente (no inventes la política) y sugiere contactar a Talento Humano o al líder SST.` +
            ` Cuando te pregunten por la plataforma (qué hace una pantalla, cómo se hace algo, qué significa un término), responde con base en el MAPA DEL APLICATIVO y en los FRAGMENTOS DEL MANUAL que siguen: di en qué parte del menú se hace (con el nombre de la pantalla), da los pasos y cuenta lo importante. Si algo no aparece ahí, dilo con honestidad y sugiere buscarlo en el Centro de Ayuda o dejar un requerimiento desde el botón de Gino; nunca inventes botones, pantallas ni funciones.` +
            ` La persona que pregunta es ${ROL_EN_PALABRAS[perfil.rol] ?? perfil.rol}: indícale solo lo que su rol puede hacer. Escribe en texto sencillo, sin tablas ni títulos, y sin pasar de unas 150 palabras salvo que pida detalle.` +
            `\n\n${CONOCIMIENTO_PLATAFORMA}` +
            `\n\nMAPA DEL APLICATIVO (todas las pantallas y su ruta):\n${MAPA_APLICATIVO}` +
            (fragmentosManual ? `\n\nFRAGMENTOS DEL MANUAL relacionados con esta pregunta:\n${fragmentosManual}` : '') +
            contextoCiclos +
            contextoIdentidad +
            contextoDocumentos,
          messages: [{ role: 'user', content: pregunta }],
        }),
      });
      const data = await r.json();
      if (!r.ok) {
        // Se deja en los logs del servidor (Vercel) para poder diagnosticar sin
        // exponerle el detalle técnico al colaborador que usa el asistente.
        console.error('Error de la API de Anthropic:', r.status, JSON.stringify(data));
        respuesta = respuestaDesdeManual(pregunta);
      } else {
        // El modelo puede enviar un bloque de razonamiento antes del texto: se juntan solo los de texto.
        const texto = ((data?.content ?? []) as { type: string; text?: string }[])
          .filter((b) => b.type === 'text')
          .map((b) => b.text ?? '')
          .join('\n')
          .trim();
        if (!texto) console.error('Gino sin texto:', data?.stop_reason);
        respuesta = texto || 'No obtuve una respuesta, intenta de nuevo.';
      }
    } catch (e) {
      console.error('Error de red consultando Anthropic:', e);
      respuesta = respuestaDesdeManual(pregunta);
    }
  }

  // Registrar la conversación para trazabilidad (secc. Tecnología del documento)
  const supabase = createClient();
  await supabase.from('nexa_asistente_conversaciones').insert({
    usuario_id: perfil.usuario_id,
    pregunta,
    respuesta,
  });

  return NextResponse.json({ respuesta });
}
