import { requireAdmin } from "@/features/admin/auth";
import { AreasManager } from "@/components/admin/AreasManager";

export default async function AdminAreasPage() {
  const { supabase } = await requireAdmin();
  const { data: areas } = await supabase
    .from("areas")
    .select("*")
    .order("sort_order", { ascending: true });

  return <AreasManager areas={areas ?? []} />;
}
