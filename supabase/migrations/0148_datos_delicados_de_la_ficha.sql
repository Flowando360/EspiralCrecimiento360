-- Salario, documento, afiliaciones y contrato de la ficha: solo Talento Humano de la empresa y la propia persona.
-- Las reglas de fila no pueden ocultar columnas, así que se quita el permiso de LEER esas columnas en `colaboradores`
-- y se leen por una vista que filtra quién puede verlas. Escribir no cambia (lo siguen controlando las reglas).
--
-- OJO al crear columnas nuevas en `colaboradores`: la aplicación no podrá leerlas hasta conceder
--   grant select (columna) on colaboradores to authenticated, anon;
-- y un `select('*')` sobre `colaboradores` con la sesión de un usuario ya no funciona.
--
-- Para deshacer en una emergencia:  grant select on colaboradores to authenticated, anon;
-- Idempotente.

create or replace view v_colaboradores_datos_privados with (security_barrier = true) as
select id, empresa_id, nombre_completo, estado, es_externo,
       salario, numero_documento, eps, arl, afp, caja_compensacion, contrato_url
from colaboradores
where (fn_mi_rol() = 'admin_th'::rol_usuario and empresa_id = fn_mi_empresa_id())
   or id = fn_mi_colaborador_id();

revoke all on v_colaboradores_datos_privados from public, anon, authenticated;
grant select on v_colaboradores_datos_privados to authenticated;

do $$
declare
  columnas text;
begin
  select string_agg(quote_ident(column_name), ', ' order by ordinal_position) into columnas
  from information_schema.columns
  where table_schema = 'public' and table_name = 'colaboradores'
    and column_name not in ('salario', 'numero_documento', 'eps', 'arl', 'afp', 'caja_compensacion', 'contrato_url');

  revoke select on public.colaboradores from authenticated, anon;
  execute format('grant select (%s) on public.colaboradores to authenticated, anon', columnas);
end $$;

-- El historial del líder no incluye los movimientos salariales (traen las cifras).
alter policy "historial: lider ve el de su equipo" on historial_movimientos using (
  fn_es_mi_equipo(colaborador_id) and tipo::text <> 'aumento_salarial'
);
