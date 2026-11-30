begin;

create table public.keepalive_health (
  id integer primary key check (id = 1)
);

insert into public.keepalive_health (id) values (1);

alter table public.keepalive_health enable row level security;
revoke all on public.keepalive_health from public, anon, authenticated, service_role;
grant select on public.keepalive_health to anon;

create policy "Read keepalive health row"
  on public.keepalive_health for select
  to anon
  using (id = 1);

commit;
