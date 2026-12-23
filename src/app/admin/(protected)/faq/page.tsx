import { requireAdmin } from "@/features/admin/auth";
import { FaqsManager } from "@/components/admin/FaqsManager";

export default async function AdminFaqPage() {
  const { supabase } = await requireAdmin();
  const { data: faqs } = await supabase
    .from("faqs")
    .select("*")
    .order("sort_order", { ascending: true });

  return <FaqsManager faqs={faqs ?? []} />;
}
