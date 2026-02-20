create extension if not exists "pgcrypto";

do $$ begin
  create type public.user_role as enum ('user', 'admin');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.resource_type as enum ('article', 'video', 'course', 'doc');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.resource_difficulty as enum ('beginner', 'basic', 'intermediate');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.path_stage as enum ('beginner', 'basic', 'project');
exception when duplicate_object then null;
end $$;

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  role public.user_role not null default 'user',
  created_at timestamptz not null default now()
);

create table if not exists public.learning_paths (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text not null,
  order_index int not null default 100
);

create table if not exists public.path_stages (
  id uuid primary key default gen_random_uuid(),
  path_id uuid not null references public.learning_paths(id) on delete cascade,
  stage public.path_stage not null,
  order_index int not null default 100
);

create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  source_url text unique not null,
  source_domain text not null,
  type public.resource_type not null,
  difficulty public.resource_difficulty not null,
  language text not null default 'zh-CN',
  estimated_minutes int not null check (estimated_minutes > 0),
  is_active boolean not null default true,
  author text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.resource_contents (
  resource_id uuid primary key references public.resources(id) on delete cascade,
  summary_text text not null,
  cached_body_markdown text not null,
  cache_updated_at timestamptz not null default now(),
  constraint cached_body_len check (char_length(cached_body_markdown) <= 1800)
);

create table if not exists public.resource_tags (
  id uuid primary key default gen_random_uuid(),
  name text unique not null
);

create table if not exists public.resource_tag_map (
  resource_id uuid not null references public.resources(id) on delete cascade,
  tag_id uuid not null references public.resource_tags(id) on delete cascade,
  primary key (resource_id, tag_id)
);

create table if not exists public.stage_resource_map (
  stage_id uuid not null references public.path_stages(id) on delete cascade,
  resource_id uuid not null references public.resources(id) on delete cascade,
  recommended_order int not null default 100,
  is_required boolean not null default false,
  primary key (stage_id, resource_id)
);

create table if not exists public.favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  resource_id uuid not null references public.resources(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, resource_id)
);

create table if not exists public.sources (
  id uuid primary key default gen_random_uuid(),
  domain text unique not null,
  rss_url text,
  crawl_policy text not null default 'respect_robots',
  is_enabled boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.crawl_jobs (
  id uuid primary key default gen_random_uuid(),
  source_id uuid not null references public.sources(id) on delete cascade,
  status text not null check (status in ('queued', 'running', 'succeeded', 'failed')),
  started_at timestamptz,
  finished_at timestamptz,
  error_log text
);

create table if not exists public.copyright_requests (
  id uuid primary key default gen_random_uuid(),
  resource_id uuid references public.resources(id) on delete set null,
  request_type text not null,
  status text not null default 'open',
  handled_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_resources_active_updated on public.resources (is_active, updated_at desc);
create index if not exists idx_resources_domain on public.resources (source_domain);
create index if not exists idx_stage_resource_order on public.stage_resource_map (stage_id, recommended_order);
create index if not exists idx_favorites_user_created on public.favorites (user_id, created_at desc);
create index if not exists idx_crawl_jobs_source_status on public.crawl_jobs (source_id, status);

alter table public.users enable row level security;
alter table public.favorites enable row level security;
alter table public.resources enable row level security;
alter table public.resource_contents enable row level security;

create policy "users_select_self" on public.users
for select using (auth.uid() = id);

create policy "users_update_self" on public.users
for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "favorites_select_self" on public.favorites
for select using (auth.uid() = user_id);

create policy "favorites_modify_self" on public.favorites
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "resources_read_active" on public.resources
for select using (is_active = true);

create policy "resource_contents_read_all" on public.resource_contents
for select using (true);
