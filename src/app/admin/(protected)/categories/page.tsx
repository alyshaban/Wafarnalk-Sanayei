import { requireAdmin } from "@/features/admin/auth";
import { CategoriesManager } from "@/components/admin/CategoriesManager";

export default async function AdminCategoriesPage() {
  const { supabase } = await requireAdmin();
  const { data: categories } = await supabase
    .from("categories")
    .select("id, name, slug, description, icon, is_active, sort_order")
    .order("sort_order", { ascending: true });

  return <CategoriesManager categories={categories ?? []} />;
}
