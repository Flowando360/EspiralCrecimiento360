-- 0151 · Externos que participan en el Encuentro de Crecimiento (vale para todas las empresas).
-- Talento Humano activa la participación en la ficha del externo y elige quién lo evalúa.
-- Tienen autoevaluación y la valoración de su evaluador; sin pares, y no suman en los indicadores de personal.

alter table colaboradores
  add column if not exists participa_encuentro boolean not null default false,
  add column if not exists evaluador_encuentro_id uuid references colaboradores(id) on delete set null;

comment on column colaboradores.participa_encuentro is 'Solo externos: entra a los ciclos de evaluación.';
comment on column colaboradores.evaluador_encuentro_id is 'Solo externos: quién los evalúa. Vacío = su responsable interno.';

grant select (participa_encuentro, evaluador_encuentro_id) on colaboradores to authenticated, anon;

create or replace function fn_validar_evaluador_externo() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not new.es_externo then
    new.participa_encuentro := false;
    new.evaluador_encuentro_id := null;
  elsif new.evaluador_encuentro_id is not null and not exists (
    select 1 from colaboradores c
    where c.id = new.evaluador_encuentro_id and c.empresa_id = new.empresa_id and not c.es_externo and c.id <> new.id
  ) then
    raise exception 'Quien evalúa debe ser un colaborador de la misma empresa';
  end if;
  return new;
end $$;

drop trigger if exists trg_validar_evaluador_externo on colaboradores;
create trigger trg_validar_evaluador_externo
  before insert or update of es_externo, participa_encuentro, evaluador_encuentro_id on colaboradores
  for each row execute function fn_validar_evaluador_externo();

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
UNION ALL
 SELECT c.id, 'autoevaluacion'::tipo_evaluador, c.id
   FROM colaboradores c
  WHERE c.es_externo AND c.participa_encuentro AND c.estado = ANY (ARRAY['activo'::estado_colaborador, 'periodo_prueba'::estado_colaborador])
UNION ALL
 SELECT c.id, 'lider'::tipo_evaluador, COALESCE(c.evaluador_encuentro_id, c.lider_id)
   FROM colaboradores c
  WHERE c.es_externo AND c.participa_encuentro AND COALESCE(c.evaluador_encuentro_id, c.lider_id) IS NOT NULL
    AND c.estado = ANY (ARRAY['activo'::estado_colaborador, 'periodo_prueba'::estado_colaborador])
) q
where exists (select 1 from colaboradores c where c.id = q.colaborador_id and c.empresa_id = fn_mi_empresa_id())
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
     JOIN colaboradores miembro ON miembro.lider_id = lider.id AND miembro.estado = 'activo'::estado_colaborador AND miembro.es_externo = false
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
