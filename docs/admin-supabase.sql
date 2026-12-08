create extension if not exists pgcrypto;

create table public.admin_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  role text not null check (role in ('esteticista', 'admin')),
  created_at timestamptz not null default now()
);

create table public.clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  birth_date date,
  phone text not null,
  email text,
  service_id text not null,
  symptoms text,
  pain_level smallint check (pain_level between 0 and 10),
  extra text,
  objective text,
  health text,
  assessment text,
  initial_photo_path text,
  photo_consent boolean not null default false,
  contact_consent boolean not null default false,
  evaluation_date date,
  return_days integer,
  return_date date,
  last_contact date,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.sessions (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  session_date date not null,
  service_id text not null,
  notes text not null,
  before_photo_path text,
  after_photo_path text,
  next_return date,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  service_id text not null,
  appointment_date date not null,
  appointment_time time not null,
  status text not null default 'agendado' check (status in ('agendado', 'concluido', 'cancelado')),
  notes text,
  payment_id uuid,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table public.client_packages (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  service_id text not null,
  total_sessions integer not null check (total_sessions > 0),
  used_sessions integer not null default 0 check (used_sessions >= 0),
  price numeric(12,2) not null default 0,
  starts_at date not null,
  expires_at date,
  notes text,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  service_id text not null,
  description text,
  amount numeric(12,2) not null default 0,
  due_date date not null,
  paid_date date,
  method text,
  status text not null default 'pendente' check (status in ('pago', 'pendente')),
  package_id uuid references public.client_packages(id) on delete set null,
  appointment_id uuid references public.appointments(id) on delete set null,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

alter table public.admin_profiles enable row level security;
alter table public.clients enable row level security;
alter table public.sessions enable row level security;
alter table public.appointments enable row level security;
alter table public.client_packages enable row level security;
alter table public.payments enable row level security;

create policy "admin profiles read own" on public.admin_profiles
  for select to authenticated using (user_id = auth.uid());

create policy "authorized users manage clients" on public.clients
  for all to authenticated
  using (exists (select 1 from public.admin_profiles where user_id = auth.uid()))
  with check (exists (select 1 from public.admin_profiles where user_id = auth.uid()));

create policy "authorized users manage sessions" on public.sessions
  for all to authenticated
  using (exists (select 1 from public.admin_profiles where user_id = auth.uid()))
  with check (exists (select 1 from public.admin_profiles where user_id = auth.uid()));

create policy "authorized users manage appointments" on public.appointments
  for all to authenticated
  using (exists (select 1 from public.admin_profiles where user_id = auth.uid()))
  with check (exists (select 1 from public.admin_profiles where user_id = auth.uid()));

create policy "authorized users manage packages" on public.client_packages
  for all to authenticated
  using (exists (select 1 from public.admin_profiles where user_id = auth.uid()))
  with check (exists (select 1 from public.admin_profiles where user_id = auth.uid()));

create policy "authorized users manage payments" on public.payments
  for all to authenticated
  using (exists (select 1 from public.admin_profiles where user_id = auth.uid()))
  with check (exists (select 1 from public.admin_profiles where user_id = auth.uid()));
