-- KRANG CRM 1.79.0: firma del preventivo da parte del cliente tramite link.
-- Il preventivo e la risposta del cliente sono CIFRATI sul dispositivo (AES-GCM): la chiave sta solo nel link, dopo il #,
-- e non arriva mai al server. Qui restano solo testi cifrati e l'impronta (SHA-256) del codice del link.
create table if not exists public.quote_links(
  h text primary key check (h ~ '^[0-9a-f]{64}$'),
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  doc text not null check (length(doc) between 20 and 400000),
  resp text check (resp is null or length(resp) between 20 and 200000),
  created timestamptz not null default now(),
  exp timestamptz not null,
  resp_at timestamptz,
  ipx text not null default ''
);
create index if not exists quote_links_owner on public.quote_links(owner,created);
alter table public.quote_links enable row level security;
revoke all on public.quote_links from anon, authenticated;
grant select, insert, delete on public.quote_links to authenticated;
create policy quote_links_own_r on public.quote_links for select to authenticated using (owner=auth.uid());
create policy quote_links_own_i on public.quote_links for insert to authenticated with check (owner=auth.uid() and resp is null);
create policy quote_links_own_d on public.quote_links for delete to authenticated using (owner=auth.uid());
-- Tetto: al massimo 300 link per utente.
create or replace function public.quote_links_cap() returns trigger language plpgsql security definer set search_path=public as $$
begin if (select count(*) from public.quote_links where owner=new.owner)>=300 then raise exception 'limite link'; end if; return new; end $$;
drop trigger if exists quote_links_cap on public.quote_links;
create trigger quote_links_cap before insert on public.quote_links for each row execute function public.quote_links_cap();
revoke all on function public.quote_links_cap() from public, anon, authenticated;
