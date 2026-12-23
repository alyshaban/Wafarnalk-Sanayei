import { getProjectSettings } from "@/features/public/queries";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { FloatingWhatsAppButton } from "@/components/layout/FloatingWhatsAppButton";
import { AnalyticsTracker } from "@/components/analytics/AnalyticsTracker";
import { LocalRequestsCleanup } from "@/components/request/LocalRequestsCleanup";

export default async function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getProjectSettings();

  return (
    <div className="flex min-h-screen flex-col pb-16 md:pb-0">
      <AnalyticsTracker />
      <LocalRequestsCleanup />
      <Header projectName={settings.project_name} />
      <main className="flex-1">{children}</main>
      <Footer
        projectName={settings.project_name}
        whatsappNumber={settings.whatsapp_number}
        socialLinks={settings.social_links}
      />
      <FloatingWhatsAppButton whatsappNumber={settings.whatsapp_number} />
      <MobileBottomBar />
    </div>
  );
}
