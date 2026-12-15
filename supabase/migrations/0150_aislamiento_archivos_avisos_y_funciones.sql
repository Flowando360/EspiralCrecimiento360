-- 0150 · Aislamiento entre empresas en archivos, avisos y funciones internas.
-- Se usan reglas RESTRICTIVAS: se suman a las que ya existen y ninguna regla futura puede saltárselas.

-- ── Archivos: la primera carpeta de la ruta es la empresa ──────────────────
drop policy if exists "aislamiento: cada empresa solo sus archivos" on storage.objects;
create policy "aislamiento: cada empresa solo sus archivos" on storage.objects
  as restrictive for all to anon, authenticated
  using (
    bucket_id in ('guia-del-flow', 'pilares-del-flow') -- de la Guía del Flow, con otra estructura y sin reglas de acceso
    or (storage.foldername(name))[1] = public.fn_mi_empresa_id()::text
  )
  with check (
    bucket_id in ('guia-del-flow', 'pilares-del-flow')
    or (storage.foldername(name))[1] = public.fn_mi_empresa_id()::text
  );

-- ── Avisos: solo los de personas de mi empresa ─────────────────────────────
create or replace function fn_usuario_de_mi_empresa(p_usuario uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from perfiles_usuario where id = p_usuario and empresa_id = fn_mi_empresa_id())
$$;

drop policy if exists "aislamiento: avisos de mi empresa" on notificaciones;
create policy "aislamiento: avisos de mi empresa" on notificaciones
  as restrictive for all to anon, authenticated
  using (fn_usuario_de_mi_empresa(destinatario_usuario_id))
  with check (fn_usuario_de_mi_empresa(destinatario_usuario_id));

-- ── Reconocimientos: solo a personas de mi empresa ─────────────────────────
create or replace function fn_colaborador_de_mi_empresa(p_colaborador uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from colaboradores where id = p_colaborador and empresa_id = fn_mi_empresa_id())
$$;

drop policy if exists "aislamiento: reconocimientos de mi empresa" on nexa_reconocimientos;
create policy "aislamiento: reconocimientos de mi empresa" on nexa_reconocimientos
  as restrictive for all to anon, authenticated
  using (fn_colaborador_de_mi_empresa(colaborador_id))
  with check (fn_colaborador_de_mi_empresa(colaborador_id));

-- ── Funciones que solo debe llamar la propia base ──────────────────────────
revoke execute on function fn_recalcular_resultados_evaluacion(uuid) from public, anon, authenticated;
revoke execute on function fn_generar_pdi_y_formacion_por_dimension(uuid, text, text) from public, anon, authenticated;
revoke execute on function fn_sembrar_ser_aspectos(uuid) from public, anon, authenticated;
