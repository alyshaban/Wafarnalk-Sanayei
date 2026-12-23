-- 0009_clean_project_settings_and_social_links.sql
-- Remove unused columns from project_settings and add social_links jsonb column

ALTER TABLE public.project_settings
  DROP COLUMN IF EXISTS welcome_message,
  DROP COLUMN IF EXISTS request_intro_message;

ALTER TABLE public.project_settings
  ADD COLUMN IF NOT EXISTS social_links jsonb NOT NULL
  DEFAULT '{"facebook": "", "tiktok": "", "instagram": ""}'::jsonb;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'project_settings_social_links_object_chk'
  ) THEN
    ALTER TABLE public.project_settings
      ADD CONSTRAINT project_settings_social_links_object_chk
      CHECK (jsonb_typeof(social_links) = 'object');
  END IF;
END;
$$;
