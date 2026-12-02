-- KRANG CRM: files_used(uid) rispondeva con lo spazio usato da qualsiasi utente.
-- Ora risponde solo per l'utente collegato (uid = auth.uid()), altrimenti restituisce 0.
-- Firma invariata: la usa la policy di upload in 07-utilizzo.sql.
create or replace function public.files_used(uid uuid)
returns bigint language sql stable security definer
set search_path = public, storage as $$
  select coalesce(sum((metadata->>'size')::bigint),0)::bigint
  from storage.objects
  where bucket_id='media'
    and (storage.foldername(name))[1]=uid::text
    and uid = auth.uid()
$$;
revoke all on function public.files_used(uuid) from public, anon;
grant execute on function public.files_used(uuid) to authenticated;
