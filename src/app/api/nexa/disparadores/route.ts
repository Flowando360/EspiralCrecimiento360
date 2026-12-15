import { createClient } from '@/lib/supabase/server';
import { getPerfilActual } from '@/lib/supabase/get-perfil-actual';
import { NextRequest, NextResponse } from 'next/server';
import { asignarFormacionPorAlerta } from '@/lib/nexa/asignar-formacion-por-alerta';

/**
 * Invocación manual/externa del disparador (ver asignarFormacionPorAlerta
 * para la lógica real). El flujo automático de verdad corre dentro de
 * /api/alertas/check en cada ejecución del cron diario — este endpoint
 * queda para pruebas puntuales o una futura integración por trigger/webhook.
 */
export async function POST(req: NextRequest) {
  const perfil = await getPerfilActual();
  if (!perfil || perfil.rol !== 'admin_th') return NextResponse.json({ error: 'No autorizado' }, { status: 403 });

  const { alertaId } = await req.json();
  if (!alertaId) {
    return NextResponse.json({ error: 'alertaId requerido' }, { status: 400 });
  }

  // La alerta debe ser de su empresa: se lee con las reglas de la base antes de usar la clave de servicio.
  const { data: alerta } = await createClient().from('alertas').select('id').eq('id', alertaId).eq('empresa_id', perfil.empresa_id).maybeSingle();
  if (!alerta) return NextResponse.json({ error: 'Alerta no encontrada' }, { status: 404 });

  const resultado = await asignarFormacionPorAlerta(alertaId);
  return NextResponse.json(resultado, { status: resultado.ok ? 200 : 500 });
}
