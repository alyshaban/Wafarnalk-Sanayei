-- 0002_rls_and_storage.sql
-- Row Level Security policies and Storage bucket configuration

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.areas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_visitors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;

-- admin_users: authenticated users can only check their own membership
CREATE POLICY "Users can read own admin status"
  ON public.admin_users FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- categories
CREATE POLICY "Public read active categories"
  ON public.categories FOR SELECT
  TO anon, authenticated
  USING (is_active = true AND deleted_at IS NULL);

CREATE POLICY "Admin read all categories"
  ON public.categories FOR SELECT
  TO authenticated
  USING ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

CREATE POLICY "Admin insert categories"
  ON public.categories FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

CREATE POLICY "Admin update categories"
  ON public.categories FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) IN (SELECT user_id FROM public.admin_users))
  WITH CHECK ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

CREATE POLICY "Admin delete categories"
  ON public.categories FOR DELETE
  TO authenticated
  USING ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

-- services
CREATE POLICY "Public read active services"
  ON public.services FOR SELECT
  TO anon, authenticated
  USING (is_active = true AND deleted_at IS NULL);

CREATE POLICY "Admin read all services"
  ON public.services FOR SELECT
  TO authenticated
  USING ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

CREATE POLICY "Admin insert services"
  ON public.services FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

CREATE POLICY "Admin update services"
  ON public.services FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) IN (SELECT user_id FROM public.admin_users))
  WITH CHECK ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

CREATE POLICY "Admin delete services"
  ON public.services FOR DELETE
  TO authenticated
  USING ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

-- areas
CREATE POLICY "Public read active areas"
  ON public.areas FOR SELECT
  TO anon, authenticated
  USING (is_active = true AND deleted_at IS NULL);

CREATE POLICY "Admin read all areas"
  ON public.areas FOR SELECT
  TO authenticated
  USING ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

CREATE POLICY "Admin insert areas"
  ON public.areas FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

CREATE POLICY "Admin update areas"
  ON public.areas FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) IN (SELECT user_id FROM public.admin_users))
  WITH CHECK ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

CREATE POLICY "Admin delete areas"
  ON public.areas FOR DELETE
  TO authenticated
  USING ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

-- faqs
CREATE POLICY "Public read active faqs"
  ON public.faqs FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Admin read all faqs"
  ON public.faqs FOR SELECT
  TO authenticated
  USING ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

CREATE POLICY "Admin insert faqs"
  ON public.faqs FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

CREATE POLICY "Admin update faqs"
  ON public.faqs FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) IN (SELECT user_id FROM public.admin_users))
  WITH CHECK ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

CREATE POLICY "Admin delete faqs"
  ON public.faqs FOR DELETE
  TO authenticated
  USING ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

-- project_settings
CREATE POLICY "Public read project settings"
  ON public.project_settings FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admin update project settings"
  ON public.project_settings FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) IN (SELECT user_id FROM public.admin_users))
  WITH CHECK ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

CREATE POLICY "Admin insert project settings"
  ON public.project_settings FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

-- analytics: only admins can read; inserts happen via rate-limited server API
CREATE POLICY "Admin read analytics visitors"
  ON public.analytics_visitors FOR SELECT
  TO authenticated
  USING ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

CREATE POLICY "Admin read analytics events"
  ON public.analytics_events FOR SELECT
  TO authenticated
  USING ((select auth.uid()) IN (SELECT user_id FROM public.admin_users));

-- Storage bucket for category & service images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'service-images',
  'service-images',
  true,
  2097152,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']
)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read service images"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'service-images');

CREATE POLICY "Admin upload service images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'service-images'
    AND (select auth.uid()) IN (SELECT user_id FROM public.admin_users)
  );

CREATE POLICY "Admin update service images"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'service-images'
    AND (select auth.uid()) IN (SELECT user_id FROM public.admin_users)
  )
  WITH CHECK (
    bucket_id = 'service-images'
    AND (select auth.uid()) IN (SELECT user_id FROM public.admin_users)
  );

CREATE POLICY "Admin delete service images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'service-images'
    AND (select auth.uid()) IN (SELECT user_id FROM public.admin_users)
  );
