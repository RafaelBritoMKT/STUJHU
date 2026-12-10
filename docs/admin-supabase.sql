-- Admin StuJhu sem login real (decisão do Brito em 2026-12-10).
-- O navegador nunca acessa esta tabela direto. Somente a API server-side
-- do Next.js usa a service role/secret key, que fica apenas na Vercel.
-- RLS ligado e nenhuma policy para anon/authenticated = banco fechado
-- para acesso direto com anon/publishable key.

create table if not exists public.admin_state (
  dataset_key text primary key,
  data jsonb not null default '{}'::jsonb,
  version bigint not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.admin_state enable row level security;

revoke all on table public.admin_state from anon;
revoke all on table public.admin_state from authenticated;
grant usage on schema public to service_role;
grant select, insert, update, delete on table public.admin_state to service_role;

-- Bucket privado reservado para fotos clínicas numa etapa futura.
-- Hoje as fotos comprimidas em data URL fazem parte do dataset JSONB.
-- Sem policies públicas: anon/authenticated não leem nem escrevem direto.
insert into storage.buckets (id, name, public)
values ('clinical-photos', 'clinical-photos', false)
on conflict (id) do update set public = false;

-- Garante que o PostgREST enxergue a tabela/grants imediatamente.
notify pgrst, 'reload schema';
