-- 1) A Talento Humano la base le cortaba la lectura de las respuestas de evaluación (más de 8 s):
--    cada regla consultaba evaluaciones y colaboradores aplicando TAMBIÉN las reglas de esas tablas, fila por fila.
--    Ahora la lista de ids permitidos se calcula una sola vez por consulta. Quién puede ver o escribir qué NO cambia.
-- 2) Saber: los requisitos que nadie ha revisado (cargados solos como «No cumple», sin certificado_por) dejan de
--    contar como cero. Entran al porcentaje cuando Talento Humano o el líder los verifica.
-- Idempotente.

create or replace function fn_evaluaciones_de_mi_empresa() returns uuid[]
language sql stable security definer set search_path = public as $$
  select coalesce(array_agg(e.id), '{}')
  from evaluaciones e
  join colaboradores co on co.id = e.colaborador_evaluado_id
  where fn_mi_rol() = 'admin_th'::rol_usuario and co.empresa_id = fn_mi_empresa_id()
$$;

create or replace function fn_tareas_de_mi_empresa() returns uuid[]
language sql stable security definer set search_path = public as $$
  select coalesce(array_agg(et.id), '{}')
  from evaluacion_tareas et
  where et.evaluacion_id = any (fn_evaluaciones_de_mi_empresa())
$$;

create or replace function fn_mis_tareas_de_evaluacion() returns uuid[]
language sql stable security definer set search_path = public as $$
  select coalesce(array_agg(et.id), '{}')
  from evaluacion_tareas et
  where et.evaluador_colaborador_id = fn_mi_colaborador_id()
$$;

alter policy "respuestas: admin_th todo" on respuestas_evaluacion using (
  evaluacion_tarea_id = any ((select fn_tareas_de_mi_empresa())::uuid[])
);

alter policy "respuestas: leo las mias propias como evaluador" on respuestas_evaluacion using (
  evaluacion_tarea_id = any ((select fn_mis_tareas_de_evaluacion())::uuid[])
);

alter policy "respuestas: edito las mias antes del cierre" on respuestas_evaluacion using (
  evaluacion_tarea_id = any ((select fn_mis_tareas_de_evaluacion())::uuid[])
);

alter policy "items: admin_th todo" on evaluacion_items using (
  evaluacion_id = any ((select fn_evaluaciones_de_mi_empresa())::uuid[])
);

create or replace view v_saber_cumplimiento with (security_invoker = on) as
select
  colaborador_id,
  count(*) as total_items,
  count(*) filter (where estado = 'cumple') as items_cumple,
  count(*) filter (where estado = 'cumple_parcial') as items_parcial,
  count(*) filter (where estado = 'no_cumple_pendiente') as items_pendiente,
  round(
    100.0 * (count(*) filter (where estado = 'cumple') + 0.5 * count(*) filter (where estado = 'cumple_parcial'))
    / nullif(count(*) filter (where not (estado = 'no_cumple_pendiente' and certificado_por is null)), 0), 1
  ) as porcentaje_cumplimiento,
  count(*) filter (where estado = 'no_cumple_pendiente' and certificado_por is null) as items_sin_revisar
from verificaciones_saber
group by colaborador_id;

comment on view v_saber_cumplimiento is 'Porcentaje de cumplimiento del perfil de cargo (el parcial vale medio punto). Los requisitos sin revisar no cuentan hasta que alguien los verifique.';
