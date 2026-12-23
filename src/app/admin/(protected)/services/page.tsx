import { requireAdmin } from "@/features/admin/auth";
import { ServicesManager } from "@/components/admin/ServicesManager";

export default async function AdminServicesPage() {
  const { supabase } = await requireAdmin();
  const [{ data: services }, { data: categories }] = await Promise.all([
    supabase
      .from("services")
      .select("*")
      .order("sort_order", { ascending: true }),
    supabase
      .from("categories")
      .select("id, name, icon")
      .order("sort_order", { ascending: true }),
  ]);

  return (
    <ServicesManager
      services={services ?? []}
      categories={categories ?? []}
    />
  );
}
