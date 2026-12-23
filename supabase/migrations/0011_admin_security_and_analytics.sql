-- 0011_admin_security_and_analytics.sql
-- 1. Drop unused image_url columns from categories & services (icons-only project)
-- 2. Remove image/svg+xml from service-images bucket (XSS protection)
-- 3. Fix record_analytics_event 30-min session window (do not extend last_seen_at on every click/heartbeat)
-- 4. Add get_admin_analytics_summary() RPC with Africa/Cairo timezone and server-side aggregation (no 1000-row limit)

-- 1. Drop unused image_url columns
ALTER TABLE public.categories DROP COLUMN IF EXISTS image_url;
ALTER TABLE public.services DROP COLUMN IF EXISTS image_url;

-- 2. Restrict allowed MIME types for service-images bucket
UPDATE storage.buckets
SET allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp']
WHERE id = 'service-images';

-- 2. Fix analytics session tracking
CREATE OR REPLACE FUNCTION public.record_analytics_event(
  p_visitor_token uuid,
  p_event_type text
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_visitor_id uuid;
  v_last_seen timestamptz;
BEGIN
  IF p_event_type NOT IN ('visit', 'whatsapp_click') THEN
    RAISE EXCEPTION 'Invalid event_type';
  END IF;

  SELECT id, last_seen_at
    INTO v_visitor_id, v_last_seen
  FROM public.analytics_visitors
  WHERE visitor_token = p_visitor_token;

  IF v_visitor_id IS NULL THEN
    INSERT INTO public.analytics_visitors (visitor_token, first_seen_at, last_seen_at, visit_count)
    VALUES (
      p_visitor_token,
      now(),
      now(),
      CASE WHEN p_event_type = 'visit' THEN 1 ELSE 0 END
    )
    RETURNING id INTO v_visitor_id;

    INSERT INTO public.analytics_events (visitor_id, event_type)
    VALUES (v_visitor_id, p_event_type);
    RETURN;
  END IF;

  IF p_event_type = 'visit' THEN
    IF (now() - v_last_seen) >= interval '30 minutes' THEN
      UPDATE public.analytics_visitors
      SET last_seen_at = now(),
          visit_count = visit_count + 1
      WHERE id = v_visitor_id;

      INSERT INTO public.analytics_events (visitor_id, event_type)
      VALUES (v_visitor_id, 'visit');
    END IF;
  ELSE
    INSERT INTO public.analytics_events (visitor_id, event_type)
    VALUES (v_visitor_id, 'whatsapp_click');
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.record_analytics_event(uuid, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_analytics_event(uuid, text) TO service_role;

-- 3. Server-side aggregated analytics summary for Admin Dashboard (Africa/Cairo timezone)
CREATE OR REPLACE FUNCTION public.get_admin_analytics_summary()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_today date;
  v_start_date date;
  v_unique_visitors bigint;
  v_returning_visitors bigint;
  v_total_visits bigint;
  v_total_clicks bigint;
  v_visits_today bigint;
  v_clicks_today bigint;
  v_daily jsonb;
BEGIN
  IF (SELECT auth.uid()) IS NULL
     OR NOT EXISTS (
       SELECT 1 FROM public.admin_users WHERE user_id = (SELECT auth.uid())
     ) THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;

  v_today := (now() AT TIME ZONE 'Africa/Cairo')::date;
  v_start_date := v_today - 29;

  SELECT
    COUNT(*)::bigint,
    COUNT(*) FILTER (WHERE visit_count > 1)::bigint
  INTO v_unique_visitors, v_returning_visitors
  FROM public.analytics_visitors;

  SELECT
    COUNT(*) FILTER (WHERE event_type = 'visit')::bigint,
    COUNT(*) FILTER (WHERE event_type = 'whatsapp_click')::bigint,
    COUNT(*) FILTER (
      WHERE event_type = 'visit'
        AND (created_at AT TIME ZONE 'Africa/Cairo')::date = v_today
    )::bigint,
    COUNT(*) FILTER (
      WHERE event_type = 'whatsapp_click'
        AND (created_at AT TIME ZONE 'Africa/Cairo')::date = v_today
    )::bigint
  INTO v_total_visits, v_total_clicks, v_visits_today, v_clicks_today
  FROM public.analytics_events;

  WITH days AS (
    SELECT generate_series(v_start_date, v_today, interval '1 day')::date AS day
  ),
  agg AS (
    SELECT
      (created_at AT TIME ZONE 'Africa/Cairo')::date AS day,
      COUNT(*) FILTER (WHERE event_type = 'visit')::bigint AS visits,
      COUNT(*) FILTER (WHERE event_type = 'whatsapp_click')::bigint AS whatsapp_clicks
    FROM public.analytics_events
    WHERE (created_at AT TIME ZONE 'Africa/Cairo')::date >= v_start_date
    GROUP BY 1
  )
  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'date', to_char(d.day, 'YYYY-MM-DD'),
        'visits', COALESCE(a.visits, 0),
        'whatsappClicks', COALESCE(a.whatsapp_clicks, 0)
      )
      ORDER BY d.day
    ),
    '[]'::jsonb
  )
  INTO v_daily
  FROM days d
  LEFT JOIN agg a ON a.day = d.day;

  RETURN jsonb_build_object(
    'uniqueVisitors', COALESCE(v_unique_visitors, 0),
    'returningVisitors', COALESCE(v_returning_visitors, 0),
    'totalVisits', COALESCE(v_total_visits, 0),
    'totalWhatsappClicks', COALESCE(v_total_clicks, 0),
    'visitsToday', COALESCE(v_visits_today, 0),
    'clicksToday', COALESCE(v_clicks_today, 0),
    'daily', v_daily
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_admin_analytics_summary() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_admin_analytics_summary() TO authenticated;
