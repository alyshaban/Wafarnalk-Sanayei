import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/features/admin/auth";
import { Logo } from "@/components/layout/Logo";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const metadata: Metadata = {
  title: "تسجيل دخول المسؤول",
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin/dashboard");
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <div className="mb-6 flex flex-col items-center text-center">
          <Logo size="lg" />
          <h1 className="mt-4 text-xl font-bold text-text">لوحة تحكم المسؤول</h1>
          <p className="mt-1 text-xs text-muted">
            مخصصة لإدارة محتوى المنصة والإعدادات فقط
          </p>
        </div>

        <AdminLoginForm />
      </div>
    </div>
  );
}
