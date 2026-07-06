-- Southern True Digital portal schema. Run once in the Supabase SQL editor.

create table public.clients (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  business_name text,
  project_name text default 'Website project',
  contract_accepted boolean default false,
  contract_accepted_at timestamptz,
  assets_complete boolean default false,
  created_at timestamptz default now()
);

create table public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  data jsonb not null,
  submitted_at timestamptz default now()
);

create table public.assets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  category text not null,
  file_path text,
  link_url text,
  created_at timestamptz default now()
);

alter table public.clients      enable row level security;
alter table public.applications enable row level security;
alter table public.assets       enable row level security;

create policy "own client row"   on public.clients      for all using (id = auth.uid())      with check (id = auth.uid());
create policy "own applications" on public.applications for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own assets"       on public.assets       for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.clients (id, full_name) values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute procedure public.handle_new_user();

insert into storage.buckets (id, name, public) values ('brand-assets', 'brand-assets', false);
create policy "own uploads read"   on storage.objects for select using (bucket_id = 'brand-assets' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own uploads write"  on storage.objects for insert with check (bucket_id = 'brand-assets' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own uploads delete" on storage.objects for delete using (bucket_id = 'brand-assets' and (storage.foldername(name))[1] = auth.uid()::text);
