-- Supabase setup SQL (run in Supabase SQL editor)

-- 1) Create storage bucket for music (can also create via Supabase UI)
-- Note: storage buckets are usually created via the UI; example SQL below is for tables.

-- 2) Example table for tracks metadata (optional)
create table if not exists tracks (
  id uuid primary key default gen_random_uuid(),
  title text,
  author text,
  path text,
  uploaded_by uuid,
  is_public boolean default true,
  created_at timestamptz default now()
);

-- Grant RLS/permissions as appropriate.

-- After creating the bucket 'music', upload files under 'uploads/' and set public access or use signed URLs.
