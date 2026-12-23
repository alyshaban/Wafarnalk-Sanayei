import { requireAdmin } from "@/features/admin/auth";
import { AreasManager } from "@/components/admin/AreasManager";

export default async function AdminAreasPage() {
  const { supabase } = await requireAdmin();
  const { data: areas } = await supabase
    .from("areas")
    .select("id, name, is_active, sort_order")
    .order("sort_order", { ascending: true });

  return <AreasManager areas={areas ?? []} />;
}
