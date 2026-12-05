-- ============================================================================
-- 003_storage_bucket.sql
-- Supabase Storage bucket (`agency-media`) + Admin-only write RLS
-- ============================================================================

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'agency-media',
  'agency-media',
  true,
  5242880, -- 5 MB max per upload
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'application/pdf']
)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "agency_media_public_read"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'agency-media');

CREATE POLICY "agency_media_admin_insert"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'agency-media' AND public.is_admin());

CREATE POLICY "agency_media_admin_update"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'agency-media' AND public.is_admin())
  WITH CHECK (bucket_id = 'agency-media' AND public.is_admin());

CREATE POLICY "agency_media_admin_delete"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'agency-media' AND public.is_admin());
