-- 0008_split_anon_authenticated_select.sql
-- Separate anon SELECT (no admin_users subquery) from authenticated SELECT (single permissive policy per role)

DROP POLICY IF EXISTS "Read categories" ON public.categories;
CREATE POLICY "Anon read active categories"
  ON public.categories FOR SELECT
  TO anon
  USING (is_active = true AND deleted_at IS NULL);
CREATE POLICY "Authenticated read categories"
  ON public.categories FOR SELECT
  TO authenticated
  USING (
    (is_active = true AND deleted_at IS NULL)
    OR ((select auth.uid()) IN (SELECT user_id FROM public.admin_users))
  );

DROP POLICY IF EXISTS "Read services" ON public.services;
CREATE POLICY "Anon read active services"
  ON public.services FOR SELECT
  TO anon
  USING (is_active = true AND deleted_at IS NULL);
CREATE POLICY "Authenticated read services"
  ON public.services FOR SELECT
  TO authenticated
  USING (
    (is_active = true AND deleted_at IS NULL)
    OR ((select auth.uid()) IN (SELECT user_id FROM public.admin_users))
  );

DROP POLICY IF EXISTS "Read areas" ON public.areas;
CREATE POLICY "Anon read active areas"
  ON public.areas FOR SELECT
  TO anon
  USING (is_active = true AND deleted_at IS NULL);
CREATE POLICY "Authenticated read areas"
  ON public.areas FOR SELECT
  TO authenticated
  USING (
    (is_active = true AND deleted_at IS NULL)
    OR ((select auth.uid()) IN (SELECT user_id FROM public.admin_users))
  );

DROP POLICY IF EXISTS "Read faqs" ON public.faqs;
CREATE POLICY "Anon read active faqs"
  ON public.faqs FOR SELECT
  TO anon
  USING (is_active = true);
CREATE POLICY "Authenticated read faqs"
  ON public.faqs FOR SELECT
  TO authenticated
  USING (
    is_active = true
    OR ((select auth.uid()) IN (SELECT user_id FROM public.admin_users))
  );
