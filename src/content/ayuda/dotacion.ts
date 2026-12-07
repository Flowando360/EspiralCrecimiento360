import type { ModuloAyuda } from '@/types/ayuda';

export const moduloDotacion: ModuloAyuda = {
  slug: 'dotacion',
  titulo: 'Dotación',
  descripcion:
    'Elementos personales (uniformes, EPP) y equipos de trabajo entregados a cada colaborador, con constancia de entrega, control de inventario por talla y alertas de vencimiento.',
  paginas: [
    {
      slug: 'index',
      ruta: '/dotacion',
      titulo: 'Gestión de Dotaciones',
      resumen: 'Historial de todas las entregas de dotación de la empresa — elementos personales (uniforme, botas, EPP) y equipos de trabajo (herramienta, cómputo, celular).',
      camposYBotones: [
        {
          nombre: 'Registrar entrega (admin_th)',
          explicacion:
            'Elige el colaborador y la categoría. Puede tomarse "Del catálogo" (elige artículo y talla ya cargados en el inventario — el stock baja solo) o "Texto libre" (nombre y talla escritos a mano, sin descontar inventario). En dotación, el periodo se calcula desde la fecha de entrega y la renovación es el próximo corte obligatorio (30 de abril, 31 de agosto o 20 de diciembre). Antes de guardar se verifica que el colaborador gane hasta 2 SMLMV y tenga más de 3 meses de antigüedad continua.',
        },
        {
          nombre: 'Entrega no elegible (justificación)',
          explicacion:
            'Si el colaborador no cumple, la entrega queda bloqueada y se muestran los motivos. Admin_th puede entregarla de todos modos escribiendo una justificación, que queda registrada en la entrega.',
        },
        {
          nombre: 'Bono de vestuario (admin_th)',
          explicacion:
            'Solo está disponible para artículos del catálogo marcados como vestuario o calzado. Canjeable únicamente por esos elementos; nunca en dinero.',
        },
        {
          nombre: 'Uso: verificado / no usó (admin_th)',
          explicacion:
            'Registra si el trabajador usó la dotación. Si no la usó, el empleador queda eximido de entregarla en el periodo siguiente, y la app lo muestra como "No es obligatoria".',
        },
        { nombre: 'Confirmar recibido (en Mi Perfil)', explicacion: 'El propio colaborador confirma que recibió el elemento en buenas condiciones. Queda marcado como "Firmado" con fecha y hora. Las entregas pendientes aparecen en Mi Perfil.' },
        { nombre: 'Adjuntar acta (foto o PDF)', explicacion: 'Para cuando la constancia se firma en papel en vez de confirmarse en la plataforma. Antes de adjuntarla hay que marcar "En buenas condiciones". Puede adjuntarla admin_th o el propio colaborador dueño de la entrega.' },
        { nombre: 'Cambiar estado (admin_th)', explicacion: 'Entregado / Devuelto / Perdido / Dañado — el checklist de devolución al momento de un retiro, o para registrar pérdida/daño en cualquier momento.' },
        { nombre: 'Duplicados', explicacion: 'No se permite entregar dos veces el mismo artículo y talla en el mismo corte mientras la entrega anterior siga en poder del trabajador. Si hace falta reponerlo, registra antes la devolución o la pérdida, o usa una justificación.' },
        { nombre: 'Renovar antes de… (en rojo)', explicacion: 'Se resalta cuando la fecha de vencimiento (próximo corte obligatorio) está a 15 días o menos.' },
        { nombre: 'Catálogo e inventario / Reporte de consumo (admin_th)', explicacion: 'Accesos directos a las otras dos pantallas del módulo.' },
      ],
      notas: [
        'Gestión de dotaciones está en Administración y es exclusivo de Talento Humano. Los líderes no participan en la dotación.',
        'El colaborador confirma lo que recibió desde Mi Perfil, en la sección "Dotación por confirmar".',
        'Desde la ficha de un colaborador (Espiral de Crecimiento) se puede filtrar directamente su historial de dotación.',
      ],
    },
    {
      slug: 'catalogo',
      ruta: '/dotacion/catalogo',
      titulo: 'Catálogo e inventario',
      resumen: 'Artículos que la empresa maneja en bodega, agrupados por categoría, con existencias por talla.',
      camposYBotones: [
        { nombre: 'Agregar artículo', explicacion: 'Categoría (texto libre, ej. Calzado, Camisas, Cascos), nombre, si maneja tallas o no, y si es vestuario o calzado (admite bono de vestuario).' },
        { nombre: 'Agregar talla', explicacion: 'Talla (o "Única" si no aplica), stock inicial y stock mínimo antes de avisar.' },
        { nombre: 'Recibir en bodega', explicacion: 'Suma unidades al stock disponible cuando llega una compra del proveedor.' },
        { nombre: 'Stock mínimo', explicacion: 'Editable en línea — cuando el disponible cae a ese nivel o menos, la talla se resalta en rojo con un ícono de alerta.' },
        { nombre: 'Activar / desactivar artículo', explicacion: 'Un artículo desactivado deja de aparecer como opción al registrar una entrega nueva, pero no borra el historial de entregas ya hechas con él.' },
        { nombre: 'Eliminar', explicacion: 'Quita el artículo (o una talla) del catálogo por completo.' },
      ],
      notas: [
        'Exclusivo de admin_th. Está en Administración.',
        'Cada artículo puede tener una referencia (modelo) y varias tallas.',
        'En "Kit de dotación por cargo" se define qué artículos y cuántos le corresponden a cada cargo. El área define el kit; las fechas de entrega siguen siendo las de ley.',
        'Registrar una entrega "Del catálogo" descuenta el stock disponible de la talla elegida automáticamente; una entrega "Texto libre" no toca el inventario.',
      ],
    },
    {
      slug: 'seguimiento',
      ruta: '/dotacion/seguimiento',
      titulo: 'Seguimiento por persona',
      resumen: 'Para cada colaborador activo: qué le corresponde según su cargo, qué ya recibió en el corte actual, qué le falta y si es elegible.',
      camposYBotones: [
        { nombre: 'Corte actual', explicacion: 'El corte obligatorio en el que estamos hoy y su fecha límite. También muestra cuándo vence la dotación de este corte.' },
        { nombre: 'Falta en este corte', explicacion: 'Artículos del kit de su cargo que aún no se le han entregado en el corte actual.' },
        { nombre: 'Elegible / No elegible', explicacion: 'Si cumple salario ≤ 2 SMLMV y más de 3 meses de antigüedad hoy. Si no cumple, muestra el motivo.' },
      ],
      notas: ['Exclusivo de admin_th. Está en Administración.'],
    },
    {
      slug: 'dotacion-desde-la-ficha',
      ruta: '/espiral-crecimiento/colaboradores/*/dotacion',
      titulo: 'Dotación de una persona (desde su ficha)',
      resumen: 'Lo que le corresponde a esta persona según su cargo, lo que ya recibió y lo que le falta, sin salir de su ficha.',
      camposYBotones: [
        { nombre: 'Corte actual', explicacion: 'El período de entrega obligatorio en el que estamos y su fecha límite.' },
        { nombre: 'Falta en este corte', explicacion: 'Artículos del kit de su cargo que todavía no se le han entregado.' },
        { nombre: 'Elegible / No elegible', explicacion: 'Dice si cumple las condiciones legales de salario y antigüedad; si no, muestra el motivo.' },
      ],
      notas: ['El catálogo de artículos, los kits por cargo y el reporte general están en Administración → Dotaciones.'],
    },
    {
      slug: 'reporte',
      ruta: '/dotacion/reporte',
      titulo: 'Reporte de consumo de dotación',
      resumen: 'Cuántas dotaciones se han entregado, para proyectar compras futuras.',
      camposYBotones: [
        { nombre: 'Filtros', explicacion: 'Por área, por cargo y por mes — se pueden combinar.' },
        { nombre: 'Totales', explicacion: 'Número de entregas y de unidades entregadas, según el filtro activo.' },
        { nombre: 'Tablas agrupadas', explicacion: 'Por mes, por área y por cargo — cada una con su número de entregas y de unidades, para detectar dónde se consume más.' },
      ],
      notas: ['Exclusivo de admin_th.'],
    },
  ],
};
