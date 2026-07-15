-- Meridiana: catalog, accounts and the newsletter list.
--
-- Security model: the Worker only ever holds the PUBLISHABLE (anon) key. Every
-- rule below is enforced by RLS inside Postgres, so a leaked anon key can read
-- published catalog rows and nothing else. There is no service-role key in the
-- Worker, and no code path where the app decides its own permissions.

-- ── roles ────────────────────────────────────────────────────────────
create type public.user_role as enum ('cliente', 'admin');

-- ── profiles: one row per auth user, carrying the role ────────────────
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  nombre text not null default '',
  role public.user_role not null default 'cliente',
  created_at timestamptz not null default now()
);

-- The admin is seeded by EMAIL, not by id: the account does not exist until
-- someone registers with it, and the role has to be waiting when they do.
create table public.admin_emails (
  email text primary key
);
insert into public.admin_emails (email) values ('fazt@faztweb.com');

-- Runs as the definer so a brand-new signup can get a profile before it has any
-- rights of its own.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, nombre, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'nombre', ''),
    case
      when exists (select 1 from public.admin_emails a where a.email = new.email)
        then 'admin'::public.user_role
      else 'cliente'::public.user_role
    end
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Asking "is the caller an admin?" from inside a profiles policy would recurse
-- into profiles. Definer-rights lookup breaks the cycle.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  );
$$;

-- ── catalog ──────────────────────────────────────────────────────────
create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  ref text not null,
  name text not null,
  category text not null check (category in ('Ropa', 'Accesorios')),
  material text not null check (material in ('Lino', 'Algodón', 'Rafia', 'Acetato', 'Cuero')),
  material_detail text not null,
  -- Cents, not a float: money never gets to be approximate.
  price_cents integer not null check (price_cents >= 0),
  image text not null,
  alt text not null,
  detail_image text not null,
  detail_alt text not null,
  summary text not null,
  body text[] not null default '{}',
  sizes text[] not null default '{}',
  care text[] not null default '{}',
  hour text not null default '12:00',
  featured boolean not null default false,
  published boolean not null default true,
  position integer not null default 0,
  updated_at timestamptz not null default now()
);

create index products_published_position_idx on public.products (published, position);
create index products_category_idx on public.products (category);
create index products_material_idx on public.products (material);

create table public.looks (
  id uuid primary key default gen_random_uuid(),
  ref text not null,
  hour text not null,
  title text not null,
  image text not null,
  alt text not null,
  published boolean not null default true,
  position integer not null default 0
);

create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger products_touch_updated_at
  before update on public.products
  for each row execute function public.touch_updated_at();

-- ── RLS ──────────────────────────────────────────────────────────────
alter table public.profiles enable row level security;
alter table public.admin_emails enable row level security;
alter table public.products enable row level security;
alter table public.looks enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- profiles: you see yourself; admins see everyone. Nobody changes their own
-- role, because no policy grants an update of it to the owner.
create policy profiles_self_select on public.profiles
  for select using (id = auth.uid() or public.is_admin());
create policy profiles_admin_update on public.profiles
  for update using (public.is_admin()) with check (public.is_admin());

-- admin_emails: readable by nobody through the API. The trigger reads it with
-- definer rights; the outside world has no business enumerating it.
-- (RLS on with zero policies = deny all.)

-- catalog: the world reads what is published; admins do everything.
create policy products_public_read on public.products
  for select using (published or public.is_admin());
create policy products_admin_write on public.products
  for all using (public.is_admin()) with check (public.is_admin());

create policy looks_public_read on public.looks
  for select using (published or public.is_admin());
create policy looks_admin_write on public.looks
  for all using (public.is_admin()) with check (public.is_admin());

-- newsletter: anyone may subscribe, nobody may read the list back except an
-- admin. Without the read restriction the anon key would be an email dump.
create policy newsletter_anyone_insert on public.newsletter_subscribers
  for insert with check (true);
create policy newsletter_admin_read on public.newsletter_subscribers
  for select using (public.is_admin());
create policy newsletter_admin_delete on public.newsletter_subscribers
  for delete using (public.is_admin());
