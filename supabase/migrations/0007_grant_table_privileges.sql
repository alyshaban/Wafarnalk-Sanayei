-- 0007_grant_table_privileges.sql
-- Explicitly grant schema and table privileges to anon and authenticated roles (RLS enforces row-level access)

GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT SELECT ON
  public.categories,
  public.services,
  public.areas,
  public.faqs,
  public.project_settings
TO anon, authenticated;

GRANT INSERT, UPDATE, DELETE ON
  public.categories,
  public.services,
  public.areas,
  public.faqs,
  public.project_settings
TO authenticated;

GRANT SELECT ON
  public.admin_users,
  public.analytics_visitors,
  public.analytics_events
TO authenticated;
