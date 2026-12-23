-- 0010_remove_soft_delete_and_cascade.sql
-- Remove deleted_at soft-delete columns and switch to hard deletes with ON DELETE CASCADE on services.category_id

-- 1. Permanently remove previously soft-deleted rows before dropping the column
DELETE FROM public.services
WHERE deleted_at IS NOT NULL
   OR category_id IN (SELECT id FROM public.categories WHERE deleted_at IS NOT NULL);

DELETE FROM public.categories
WHERE deleted_at IS NOT NULL;

DELETE FROM public.areas
WHERE deleted_at IS NOT NULL;

-- 2. Change FK on services.category_id from ON DELETE RESTRICT to ON DELETE CASCADE
ALTER TABLE public.services
  DROP CONSTRAINT IF EXISTS services_category_id_fkey;

ALTER TABLE public.services
  ADD CONSTRAINT services_category_id_fkey
  FOREIGN KEY (category_id)
  REFERENCES public.categories(id)
  ON DELETE CASCADE;

-- 3. Drop policies that depend on deleted_at
DROP POLICY IF EXISTS "Anon read active categories" ON public.categories;
DROP POLICY IF EXISTS "Authenticated read categories" ON public.categories;
DROP POLICY IF EXISTS "Anon read active services" ON public.services;
DROP POLICY IF EXISTS "Authenticated read services" ON public.services;
DROP POLICY IF EXISTS "Anon read active areas" ON public.areas;
DROP POLICY IF EXISTS "Authenticated read areas" ON public.areas;

-- 4. Drop partial indexes that depend on deleted_at
DROP INDEX IF EXISTS public.idx_categories_public_active;
DROP INDEX IF EXISTS public.idx_services_public_active;
DROP INDEX IF EXISTS public.idx_services_featured_active;
DROP INDEX IF EXISTS public.idx_areas_public_active;

-- 5. Drop deleted_at columns
ALTER TABLE public.categories DROP COLUMN IF EXISTS deleted_at;
ALTER TABLE public.services DROP COLUMN IF EXISTS deleted_at;
ALTER TABLE public.areas DROP COLUMN IF EXISTS deleted_at;

-- 6. Recreate clean partial indexes without deleted_at
CREATE INDEX idx_categories_public_active
  ON public.categories (sort_order, created_at)
  WHERE is_active = true;

CREATE INDEX idx_services_public_active
  ON public.services (category_id, sort_order, created_at)
  WHERE is_active = true;

CREATE INDEX idx_services_featured_active
  ON public.services (sort_order, created_at)
  WHERE is_active = true AND is_featured = true;

CREATE INDEX idx_areas_public_active
  ON public.areas (sort_order, created_at)
  WHERE is_active = true;

-- 7. Recreate clean SELECT RLS policies without deleted_at
CREATE POLICY "Anon read active categories"
  ON public.categories FOR SELECT
  TO anon
  USING (is_active = true);

CREATE POLICY "Authenticated read categories"
  ON public.categories FOR SELECT
  TO authenticated
  USING (
    is_active = true
    OR ((select auth.uid()) IN (SELECT user_id FROM public.admin_users))
  );

CREATE POLICY "Anon read active services"
  ON public.services FOR SELECT
  TO anon
  USING (is_active = true);

CREATE POLICY "Authenticated read services"
  ON public.services FOR SELECT
  TO authenticated
  USING (
    is_active = true
    OR ((select auth.uid()) IN (SELECT user_id FROM public.admin_users))
  );

CREATE POLICY "Anon read active areas"
  ON public.areas FOR SELECT
  TO anon
  USING (is_active = true);

CREATE POLICY "Authenticated read areas"
  ON public.areas FOR SELECT
  TO authenticated
  USING (
    is_active = true
    OR ((select auth.uid()) IN (SELECT user_id FROM public.admin_users))
  );
