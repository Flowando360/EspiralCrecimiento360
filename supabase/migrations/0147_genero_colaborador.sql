-- Género de la persona (opcional). Va en tabla aparte, no en `colaboradores`, porque la ficha la pueden leer
-- líderes, pares y gerencia: este dato solo lo ven Talento Humano de la empresa y la propia persona.
-- Idempotente.

create table if not exists colaboradores_genero (
  colaborador_id uuid primary key references colaboradores(id) on delete cascade,
  genero text not null check (genero in ('femenino', 'masculino', 'no_binario', 'prefiere_no_decir')),
  updated_at timestamptz not null default now()
);

alter table colaboradores_genero enable row level security;

drop policy if exists "genero: admin_th de la empresa" on colaboradores_genero;
create policy "genero: admin_th de la empresa" on colaboradores_genero for all using (
  (select fn_mi_rol()) = 'admin_th'::rol_usuario and exists (
    select 1 from colaboradores c where c.id = colaboradores_genero.colaborador_id and c.empresa_id = (select fn_mi_empresa_id())
  )
);

drop policy if exists "genero: la propia persona lo ve" on colaboradores_genero;
create policy "genero: la propia persona lo ve" on colaboradores_genero for select using (
  colaborador_id = (select fn_mi_colaborador_id())
);
