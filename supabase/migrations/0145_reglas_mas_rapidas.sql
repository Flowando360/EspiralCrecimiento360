-- Velocidad: las reglas de seguridad llamaban fn_mi_rol / fn_mi_empresa_id / fn_mi_colaborador_id
-- una vez POR FILA. Envueltas en (select …) se calculan una sola vez por consulta.
-- Quién puede ver qué NO cambia. Medido en CONVERGIA: respuestas 2.250 ms → 13 ms; Ser 2.000 ms → 20 ms.
-- Las reglas de líder/colaborador se saltan para admin_th porque su propia regla ya le da todo lo de su empresa.
-- Idempotente (solo ALTER POLICY).

-- Respuestas de evaluación
alter policy "respuestas: admin_th todo" on respuestas_evaluacion using (
  (select fn_mi_rol()) = 'admin_th'::rol_usuario and exists (
    select 1 from evaluacion_tareas et
    join evaluaciones e on e.id = et.evaluacion_id
    join colaboradores co on co.id = e.colaborador_evaluado_id
    where et.id = respuestas_evaluacion.evaluacion_tarea_id and co.empresa_id = (select fn_mi_empresa_id())
  )
);

alter policy "respuestas: leo las mias propias como evaluador" on respuestas_evaluacion using (
  exists (
    select 1 from evaluacion_tareas et
    where et.id = respuestas_evaluacion.evaluacion_tarea_id and et.evaluador_colaborador_id = (select fn_mi_colaborador_id())
  )
);

alter policy "respuestas: lider y propio colaborador ven el resultado" on respuestas_evaluacion using (
  (select fn_mi_rol()) <> 'admin_th'::rol_usuario and fn_puedo_ver_respuestas_de(evaluacion_tarea_id)
);

-- Ítems de evaluación
alter policy "items: admin_th todo" on evaluacion_items using (
  (select fn_mi_rol()) = 'admin_th'::rol_usuario and exists (
    select 1 from evaluaciones e
    join colaboradores co on co.id = e.colaborador_evaluado_id
    where e.id = evaluacion_items.evaluacion_id and co.empresa_id = (select fn_mi_empresa_id())
  )
);

alter policy "items: lider, propio colaborador y evaluador asignado ven" on evaluacion_items using (
  (select fn_mi_rol()) <> 'admin_th'::rol_usuario and exists (
    select 1 from evaluaciones e
    where e.id = evaluacion_items.evaluacion_id
      and (fn_es_mi_equipo(e.colaborador_evaluado_id)
        or e.colaborador_evaluado_id = (select fn_mi_colaborador_id())
        or fn_soy_evaluador_de(e.id))
  )
);

-- Ser: Guía del Flow y su esquema
alter policy "ser: admin_th todo" on guia_del_flow using (
  (select fn_mi_rol()) = 'admin_th'::rol_usuario and exists (
    select 1 from colaboradores co
    where co.id = guia_del_flow.colaborador_id and co.empresa_id = (select fn_mi_empresa_id())
  )
);

alter policy "ser: lider gestiona la de su equipo" on guia_del_flow using (
  (select fn_mi_rol()) <> 'admin_th'::rol_usuario
  and fn_es_mi_equipo(colaborador_id) and fn_ser_comparte_con_lider(colaborador_id)
);

alter policy "ser: propio colaborador administra la suya" on guia_del_flow using (
  colaborador_id = (select fn_mi_colaborador_id())
);

alter policy "ser_puntajes: admin_th aspectos no sensibles" on ser_puntajes using (
  (select fn_mi_rol()) = 'admin_th'::rol_usuario and exists (
    select 1 from guia_del_flow g
    join colaboradores co on co.id = g.colaborador_id
    join ser_aspectos a on a.id = ser_puntajes.aspecto_id
    where g.id = ser_puntajes.guia_del_flow_id and co.empresa_id = (select fn_mi_empresa_id()) and a.sensible = false
  )
);

alter policy "ser_puntajes: colaborador ve el propio (no sensibles)" on ser_puntajes using (
  exists (
    select 1 from guia_del_flow g
    join ser_aspectos a on a.id = ser_puntajes.aspecto_id
    where g.id = ser_puntajes.guia_del_flow_id and g.colaborador_id = (select fn_mi_colaborador_id()) and a.sensible = false
  )
);

alter policy "ser_puntajes: lider ve el de su equipo (no sensibles)" on ser_puntajes using (
  (select fn_mi_rol()) <> 'admin_th'::rol_usuario and exists (
    select 1 from guia_del_flow g
    join ser_aspectos a on a.id = ser_puntajes.aspecto_id
    where g.id = ser_puntajes.guia_del_flow_id and fn_es_mi_equipo(g.colaborador_id) and a.sensible = false
  )
);
