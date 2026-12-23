-- 0005_analytics_rpc.sql
-- Privacy-first analytics event recorder (30-minute session window, zero PII)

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
    VALUES (p_visitor_token, now(), now(), 1)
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
    ELSE
      UPDATE public.analytics_visitors
      SET last_seen_at = now()
      WHERE id = v_visitor_id;
    END IF;
  ELSE
    UPDATE public.analytics_visitors
    SET last_seen_at = now()
    WHERE id = v_visitor_id;

    INSERT INTO public.analytics_events (visitor_id, event_type)
    VALUES (v_visitor_id, 'whatsapp_click');
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.record_analytics_event(uuid, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.record_analytics_event(uuid, text) TO anon, authenticated;
