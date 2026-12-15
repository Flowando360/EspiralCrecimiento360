-- 0149 · Aislamiento entre empresas en las vistas.
-- 1) Los líderes sin jefe de una empresa aparecían como "pares" de los de otra.
-- 2) Varias vistas no filtraban por empresa y se podían leer sin iniciar sesión.

-- ── Organigrama ────────────────────────────────────────────────────────────
create or replace view v_organigrama_evaluadores as
select * from (
SELECT colaboradores.id AS colaborador_id,
    'lider'::tipo_evaluador AS tipo_evaluador,
    colaboradores.lider_id AS evaluador_id
   FROM colaboradores
  WHERE colaboradores.lider_id IS NOT NULL AND (colaboradores.estado = ANY (ARRAY['activo'::estado_colaborador, 'periodo_prueba'::estado_colaborador])) AND colaboradores.es_externo = false
UNION ALL
 SELECT v_organigrama_pares.colaborador_id,
    'par'::tipo_evaluador AS tipo_evaluador,
    v_organigrama_pares.par_id AS evaluador_id
   FROM v_organigrama_pares
UNION ALL
 SELECT v_organigrama_colaboradores_a_cargo.colaborador_id,
    'colaborador_a_cargo'::tipo_evaluador AS tipo_evaluador,
    v_organigrama_colaboradores_a_cargo.colaborador_a_cargo_id AS evaluador_id
   FROM v_organigrama_colaboradores_a_cargo
UNION ALL
 SELECT colaboradores.id AS colaborador_id,
    'autoevaluacion'::tipo_evaluador AS tipo_evaluador,
    colaboradores.id AS evaluador_id
   FROM colaboradores
  WHERE (colaboradores.estado = ANY (ARRAY['activo'::estado_colaborador, 'periodo_prueba'::estado_colaborador])) AND colaboradores.es_externo = false
UNION ALL
 SELECT c1.colaborador_id,
    'par'::tipo_evaluador AS tipo_evaluador,
    c2.colaborador_id AS evaluador_id
   FROM v_lideres_de_linea_sin_lider_interno c1
     JOIN v_lideres_de_linea_sin_lider_interno c2 ON c1.colaborador_id <> c2.colaborador_id
      AND (SELECT x.empresa_id FROM colaboradores x WHERE x.id = c1.colaborador_id)
        = (SELECT y.empresa_id FROM colaboradores y WHERE y.id = c2.colaborador_id)
) q
where exists (select 1 from colaboradores c where c.id = q.colaborador_id and c.empresa_id = fn_mi_empresa_id())
   or coalesce(auth.role(), '') = 'service_role';

-- ── Indicadores y 360 ──────────────────────────────────────────────────────
create or replace view v_indicadores_empresa as
select * from (
SELECT co.empresa_id,
    count(DISTINCT co.id) FILTER (WHERE co.estado = 'activo'::estado_colaborador) AS total_activos,
    count(DISTINCT co.id) FILTER (WHERE co.estado = 'en_proceso_salida'::estado_colaborador) AS en_proceso_salida,
    round(avg(re.indice_hacer), 2) AS promedio_hacer_empresa,
    round(avg(re.indice_deber), 2) AS promedio_deber_empresa,
    round(avg(sc.porcentaje_cumplimiento), 1) AS promedio_saber_empresa,
    round(100.0 * count(*) FILTER (WHERE at.alineado)::numeric / NULLIF(count(*) FILTER (WHERE at.alineado IS NOT NULL), 0)::numeric, 1) AS pct_alineacion_talento_rol,
    count(DISTINCT al.id) FILTER (WHERE al.estado = ANY (ARRAY['pendiente'::estado_alerta, 'notificada'::estado_alerta])) AS alertas_abiertas,
    count(DISTINCT al.id) FILTER (WHERE (al.estado = ANY (ARRAY['pendiente'::estado_alerta, 'notificada'::estado_alerta])) AND al.severidad = 'critica'::severidad_alerta) AS alertas_criticas,
    count(DISTINCT co.id) FILTER (WHERE co.fecha_salida IS NOT NULL AND co.fecha_salida > (CURRENT_DATE - '1 year'::interval)) AS salidas_ultimo_anio,
    count(DISTINCT co.id) FILTER (WHERE co.fecha_salida IS NOT NULL AND co.fecha_salida > (CURRENT_DATE - '1 year'::interval) AND co.motivo_salida = 'renuncia_voluntaria'::text) AS salidas_voluntarias_ultimo_anio,
    count(DISTINCT co.id) FILTER (WHERE co.fecha_ingreso <= (CURRENT_DATE - '1 year'::interval) AND (co.fecha_salida IS NULL OR co.fecha_salida > (CURRENT_DATE - '1 year'::interval))) AS activos_hace_12_meses,
    round(100.0 * count(DISTINCT co.id) FILTER (WHERE co.fecha_salida IS NOT NULL AND co.fecha_salida > (CURRENT_DATE - '1 year'::interval))::numeric / NULLIF(count(DISTINCT co.id) FILTER (WHERE co.fecha_ingreso <= (CURRENT_DATE - '1 year'::interval) AND (co.fecha_salida IS NULL OR co.fecha_salida > (CURRENT_DATE - '1 year'::interval))), 0)::numeric, 1) AS tasa_rotacion_anual,
    round(100.0 * count(DISTINCT co.id) FILTER (WHERE co.fecha_salida IS NOT NULL AND co.fecha_salida > (CURRENT_DATE - '1 year'::interval) AND co.motivo_salida = 'renuncia_voluntaria'::text)::numeric / NULLIF(count(DISTINCT co.id) FILTER (WHERE co.fecha_ingreso <= (CURRENT_DATE - '1 year'::interval) AND (co.fecha_salida IS NULL OR co.fecha_salida > (CURRENT_DATE - '1 year'::interval))), 0)::numeric, 1) AS tasa_rotacion_voluntaria
   FROM colaboradores co
     LEFT JOIN LATERAL ( SELECT r.evaluacion_id,
            r.indice_hacer,
            r.indice_deber,
            r.semaforo_hacer,
            r.semaforo_deber,
            r.brecha_hacer,
            r.brecha_deber,
            r.detalle_por_competencia,
            r.actualizado_en
           FROM resultados_evaluacion r
             JOIN evaluaciones e ON e.id = r.evaluacion_id
          WHERE e.colaborador_evaluado_id = co.id
          ORDER BY r.actualizado_en DESC
         LIMIT 1) re ON true
     LEFT JOIN v_saber_cumplimiento sc ON sc.colaborador_id = co.id
     LEFT JOIN v_alineacion_talento_rol at ON at.colaborador_id = co.id
     LEFT JOIN alertas al ON al.colaborador_id = co.id
  WHERE co.es_externo = false
  GROUP BY co.empresa_id
) q
where q.empresa_id = fn_mi_empresa_id()
   or coalesce(auth.role(), '') = 'service_role';

create or replace view v_indicadores_equipo as
select * from (
SELECT lider.id AS lider_id,
    lider.nombre_completo AS lider_nombre,
    lider.empresa_id,
    count(DISTINCT miembro.id) AS tamano_equipo,
    round(avg(re.indice_hacer), 2) AS promedio_hacer,
    round(avg(re.indice_deber), 2) AS promedio_deber,
    round(avg(sc.porcentaje_cumplimiento), 1) AS promedio_saber,
    count(DISTINCT pdi.id) FILTER (WHERE pdi.estado = 'pendiente'::estado_pdi) AS pdi_pendientes,
    count(DISTINCT pdi.id) FILTER (WHERE pdi.estado = 'cumplido'::estado_pdi) AS pdi_cumplidos,
    count(DISTINCT al.id) FILTER (WHERE (al.estado = ANY (ARRAY['pendiente'::estado_alerta, 'notificada'::estado_alerta])) AND al.severidad = 'critica'::severidad_alerta) AS alertas_criticas_abiertas
   FROM colaboradores lider
     JOIN colaboradores miembro ON miembro.lider_id = lider.id AND miembro.estado = 'activo'::estado_colaborador
     LEFT JOIN LATERAL ( SELECT r.evaluacion_id,
            r.indice_hacer,
            r.indice_deber,
            r.semaforo_hacer,
            r.semaforo_deber,
            r.brecha_hacer,
            r.brecha_deber,
            r.detalle_por_competencia,
            r.actualizado_en
           FROM resultados_evaluacion r
             JOIN evaluaciones e ON e.id = r.evaluacion_id
          WHERE e.colaborador_evaluado_id = miembro.id
          ORDER BY r.actualizado_en DESC
         LIMIT 1) re ON true
     LEFT JOIN v_saber_cumplimiento sc ON sc.colaborador_id = miembro.id
     LEFT JOIN planes_desarrollo pdi ON pdi.colaborador_id = miembro.id
     LEFT JOIN alertas al ON al.colaborador_id = miembro.id
  GROUP BY lider.id, lider.nombre_completo, lider.empresa_id
) q
where q.empresa_id = fn_mi_empresa_id()
   or coalesce(auth.role(), '') = 'service_role';

create or replace view v_rotacion_mensual as
select * from (
SELECT empresa_id,
    date_trunc('month'::text, fecha_salida::timestamp with time zone)::date AS mes,
    count(*) AS salidas,
    count(*) FILTER (WHERE motivo_salida = 'renuncia_voluntaria'::text) AS salidas_voluntarias
   FROM colaboradores co
  WHERE fecha_salida IS NOT NULL AND fecha_salida > (CURRENT_DATE - '1 year'::interval) AND es_externo = false
  GROUP BY empresa_id, (date_trunc('month'::text, fecha_salida::timestamp with time zone))
  ORDER BY (date_trunc('month'::text, fecha_salida::timestamp with time zone)::date)
) q
where q.empresa_id = fn_mi_empresa_id()
   or coalesce(auth.role(), '') = 'service_role';

create or replace view v_360_detalle_evaluador as
select * from (
SELECT et.evaluacion_id,
    COALESCE(cp.dimension, 'hacer'::dimension_competencia) AS dimension,
    et.tipo_evaluador,
    round(avg(rv.nota), 2) AS promedio,
    count(*) AS total_respuestas
   FROM respuestas_evaluacion rv
     JOIN evaluacion_tareas et ON et.id = rv.evaluacion_tarea_id
     JOIN evaluacion_items ei ON ei.id = rv.evaluacion_item_id
     LEFT JOIN competencias cp ON cp.id = ei.competencia_id
  WHERE ei.activo = true
  GROUP BY et.evaluacion_id, (COALESCE(cp.dimension, 'hacer'::dimension_competencia)), et.tipo_evaluador
) q
where exists (select 1 from evaluaciones e join colaboradores c on c.id = e.colaborador_evaluado_id
              where e.id = q.evaluacion_id and c.empresa_id = fn_mi_empresa_id())
   or coalesce(auth.role(), '') = 'service_role';

-- ── Nadie sin sesión lee vistas; las auxiliares del organigrama, nadie directo ─
revoke all on v_organigrama_evaluadores, v_indicadores_empresa, v_indicadores_equipo,
  v_rotacion_mensual, v_360_detalle_evaluador, v_clima_ronda_resumen,
  v_clima_equipo_resumen, v_nexa_curso_opciones from anon;
revoke all on v_organigrama_pares, v_organigrama_colaboradores_a_cargo,
  v_lideres_de_linea_sin_lider_interno from anon, authenticated;

-- ── Candado: un evaluador siempre es de la misma empresa del evaluado ──────
create or replace function fn_tarea_misma_empresa() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select empresa_id from colaboradores where id = new.evaluador_colaborador_id)
     is distinct from
     (select c.empresa_id from evaluaciones e join colaboradores c on c.id = e.colaborador_evaluado_id
       where e.id = new.evaluacion_id) then
    raise exception 'El evaluador debe ser de la misma empresa que la persona evaluada';
  end if;
  return new;
end $$;

-- ── Quitar las valoraciones ya cruzadas (solo sin enviar y sin respuestas) ──
delete from evaluacion_tareas t
using evaluaciones e, colaboradores evaluado, colaboradores evaluador
where e.id = t.evaluacion_id
  and evaluado.id = e.colaborador_evaluado_id
  and evaluador.id = t.evaluador_colaborador_id
  and evaluado.empresa_id <> evaluador.empresa_id
  and not coalesce(t.completada, false)
  and not exists (select 1 from respuestas_evaluacion r where r.evaluacion_tarea_id = t.id);

drop trigger if exists trg_tarea_misma_empresa on evaluacion_tareas;
create trigger trg_tarea_misma_empresa
  before insert or update of evaluador_colaborador_id, evaluacion_id on evaluacion_tareas
  for each row execute function fn_tarea_misma_empresa();
