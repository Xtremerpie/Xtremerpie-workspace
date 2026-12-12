-- Run this only in the Supabase project owned/managed by the account holder.
-- Keep the app-downloads bucket PRIVATE. Never enable public access.
insert into storage.buckets (id, name, public)
values ('app-downloads', 'app-downloads', false)
on conflict (id) do update set public = false;

-- No public policies are created. Upload release files to this private bucket.
-- The server uses the service-role key only to mint short-lived (5-minute) signed URLs.
