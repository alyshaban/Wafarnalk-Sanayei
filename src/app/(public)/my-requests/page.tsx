import type { Metadata } from "next";
import { LocalRequestsList } from "@/components/request/LocalRequestsList";

export const metadata: Metadata = {
  title: "طلباتي السابقة",
  description: "استعراض آخر طلباتك المحفوظة محلياً على جهازك لمدة 30 يوماً.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: "/my-requests",
  },
};

export default function MyRequestsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text sm:text-3xl">طلباتي السابقة</h1>
        <p className="mt-2 text-sm text-muted sm:text-base">
          آخر الطلبات التي قمت بتجهيزها على هذا الجهاز
        </p>
      </div>

      <LocalRequestsList />
    </div>
  );
}
