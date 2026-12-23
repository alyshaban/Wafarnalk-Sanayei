-- 0006_restrict_analytics_rpc.sql
-- Restrict record_analytics_event to service_role only (zero public SECURITY DEFINER exposure)

REVOKE ALL ON FUNCTION public.record_analytics_event(uuid, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_analytics_event(uuid, text) TO service_role;
