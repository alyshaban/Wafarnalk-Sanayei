"use client";

import { useState, useTransition } from "react";
import { updateSettingsAction } from "@/features/admin/actions";
import type { SocialLinks } from "@/types/database";

interface SettingsFormProps {
  projectName: string;
  whatsappNumber: string;
  socialLinks: SocialLinks;
}

export function SettingsForm({
  projectName,
  whatsappNumber,
  socialLinks,
}: SettingsFormProps) {
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (formData: FormData) => {
    setStatus("idle");
    setErrorMsg("");
    startTransition(async () => {
      try {
        await updateSettingsAction(formData);
        setStatus("saved");
      } catch (err) {
        setStatus("error");
        setErrorMsg(
          err instanceof Error
            ? err.message
            : "تعذر حفظ الإعدادات، يرجى مراجعة البيانات المدخلة."
        );
      }
    });
  };

  return (
    <form
      action={handleSubmit}
      className="space-y-6 rounded-2xl border border-border bg-surface p-6"
    >
      <div className="space-y-4">
        <h2 className="text-base font-bold text-text">البيانات الأساسية</h2>

        <div>
          <label
            htmlFor="project_name"
            className="mb-1.5 block text-sm font-semibold text-text"
          >
            اسم المشروع
          </label>
          <input
            id="project_name"
            name="project_name"
            required
            defaultValue={projectName}
            className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="whatsapp_number"
            className="mb-1.5 block text-sm font-semibold text-text"
          >
            رقم الموبايل (WhatsApp بالصيغة الدولية دون +، مثال: 2010XXXXXXXX)
          </label>
          <input
            id="whatsapp_number"
            name="whatsapp_number"
            required
            dir="ltr"
            defaultValue={whatsappNumber}
            className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-right text-sm text-text focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-4 border-t border-border pt-5">
        <div>
          <h2 className="text-base font-bold text-text">روابط التواصل الاجتماعي</h2>
          <p className="mt-1 text-xs text-muted">
            تظهر الروابط المضافة فقط في قسم التواصل أسفل الموقع العام (اختياري).
          </p>
        </div>

        <div>
          <label
            htmlFor="facebook"
            className="mb-1.5 block text-sm font-semibold text-text"
          >
            فيسبوك (Facebook)
          </label>
          <input
            id="facebook"
            name="facebook"
            type="url"
            dir="ltr"
            defaultValue={socialLinks.facebook}
            placeholder="https://facebook.com/yourpage"
            className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-right text-sm text-text placeholder:text-muted/60 focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="tiktok"
            className="mb-1.5 block text-sm font-semibold text-text"
          >
            تيك توك (TikTok)
          </label>
          <input
            id="tiktok"
            name="tiktok"
            type="url"
            dir="ltr"
            defaultValue={socialLinks.tiktok}
            placeholder="https://tiktok.com/@youraccount"
            className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-right text-sm text-text placeholder:text-muted/60 focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="instagram"
            className="mb-1.5 block text-sm font-semibold text-text"
          >
            إنستجرام (Instagram)
          </label>
          <input
            id="instagram"
            name="instagram"
            type="url"
            dir="ltr"
            defaultValue={socialLinks.instagram}
            placeholder="https://instagram.com/youraccount"
            className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-right text-sm text-text placeholder:text-muted/60 focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      {status === "saved" ? (
        <p className="rounded-xl border border-secondary/50 bg-primary/20 px-4 py-2.5 text-xs font-semibold text-text">
          تم حفظ الإعدادات بنجاح.
        </p>
      ) : null}

      {status === "error" && errorMsg ? (
        <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs text-red-400">
          {errorMsg}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-xl bg-accent px-6 py-2.5 text-sm font-bold text-[#17231E] transition-colors hover:bg-accent-light disabled:opacity-60"
      >
        {isPending ? "جاري الحفظ..." : "حفظ الإعدادات"}
      </button>
    </form>
  );
}
