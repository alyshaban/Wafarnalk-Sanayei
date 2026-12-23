import { requireAdmin } from "@/features/admin/auth";
import { SettingsForm } from "@/components/admin/SettingsForm";
import type { SocialLinks } from "@/types/database";

export default async function AdminSettingsPage() {
  const { supabase } = await requireAdmin();
  const { data: settings } = await supabase
    .from("project_settings")
    .select("project_name, whatsapp_number, social_links")
    .eq("id", 1)
    .maybeSingle();

  const rawSocial = (settings?.social_links ?? {}) as Partial<SocialLinks>;
  const socialLinks: SocialLinks = {
    facebook: typeof rawSocial.facebook === "string" ? rawSocial.facebook : "",
    tiktok: typeof rawSocial.tiktok === "string" ? rawSocial.tiktok : "",
    instagram: typeof rawSocial.instagram === "string" ? rawSocial.instagram : "",
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">إعدادات المشروع</h1>
        <p className="mt-1 text-xs text-muted">
          تعديل اسم المشروع ورقم WhatsApp وروابط التواصل الاجتماعي.
        </p>
      </div>

      <SettingsForm
        projectName={settings?.project_name ?? "وفرنالك صنايعي"}
        whatsappNumber={settings?.whatsapp_number ?? ""}
        socialLinks={socialLinks}
      />
    </div>
  );
}
