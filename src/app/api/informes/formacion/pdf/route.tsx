import { NextRequest, NextResponse } from 'next/server';
import { leerFiltrosEquipo } from '@/lib/informes/filtros-equipo';
import { renderToBuffer } from '@react-pdf/renderer';
import { obtenerInformeFormacion } from '@/app/(dashboard)/informes/formacion/data';
import { InformeFormacionDocument } from '@/app/(dashboard)/informes/formacion/pdf-document';
import { hoyISO } from '@/lib/utils';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const { perfil, filas } = await obtenerInformeFormacion(undefined, leerFiltrosEquipo(req.nextUrl.searchParams));

  if (!perfil) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 403 });
  }

  const buffer = await renderToBuffer(<InformeFormacionDocument filas={filas} />);

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="informe-formacion-${hoyISO()}.pdf"`,
    },
  });
}
