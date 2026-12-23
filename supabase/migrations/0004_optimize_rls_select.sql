-- 0004_optimize_rls_select.sql
-- Consolidate SELECT policies into one permissive policy per table to avoid multiple_permissive_policies

DROP POLICY IF EXISTS "Public read active categories" ON public.categories;
DROP POLICY IF EXISTS "Admin read all categories" ON public.categories;
CREATE POLICY "Read categories"
  ON public.categories FOR SELECT
  TO anon, authenticated
  USING (
    (is_active = true AND deleted_at IS NULL)
    OR ((select auth.uid()) IN (SELECT user_id FROM public.admin_users))
  );

DROP POLICY IF EXISTS "Public read active services" ON public.services;
DROP POLICY IF EXISTS "Admin read all services" ON public.services;
CREATE POLICY "Read services"
  ON public.services FOR SELECT
  TO anon, authenticated
  USING (
    (is_active = true AND deleted_at IS NULL)
    OR ((select auth.uid()) IN (SELECT user_id FROM public.admin_users))
  );

DROP POLICY IF EXISTS "Public read active areas" ON public.areas;
DROP POLICY IF EXISTS "Admin read all areas" ON public.areas;
CREATE POLICY "Read areas"
  ON public.areas FOR SELECT
  TO anon, authenticated
  USING (
    (is_active = true AND deleted_at IS NULL)
    OR ((select auth.uid()) IN (SELECT user_id FROM public.admin_users))
  );

DROP POLICY IF EXISTS "Public read active faqs" ON public.faqs;
DROP POLICY IF EXISTS "Admin read all faqs" ON public.faqs;
CREATE POLICY "Read faqs"
  ON public.faqs FOR SELECT
  TO anon, authenticated
  USING (
    is_active = true
    OR ((select auth.uid()) IN (SELECT user_id FROM public.admin_users))
  );
