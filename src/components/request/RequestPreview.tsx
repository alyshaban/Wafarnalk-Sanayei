import { memo } from "react";
import { AlertCircle } from "lucide-react";

interface RequestPreviewProps {
  message: string;
}

export const RequestPreview = memo(function RequestPreview({
  message,
}: RequestPreviewProps) {
  return (
    <div
      id="request-preview"
      className="mt-6 rounded-2xl border border-accent/50 bg-surface-elevated p-5 sm:p-6"
    >
      <div className="mb-3 flex items-center gap-2 text-accent">
        <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <h2 className="text-base font-bold sm:text-lg">
          راجع المعلومات بدقة قبل الإرسال
        </h2>
      </div>

      <pre className="whitespace-pre-wrap wrap-break-word rounded-xl border border-border bg-bg p-4 font-sans text-sm leading-relaxed text-text">
        {message}
      </pre>

      <p className="mt-3 text-xs leading-relaxed text-muted">
        ملاحظة: عند الضغط على زر WhatsApp سيتم فتح التطبيق بالرسالة المجهزة أعلاه، وتحتاج للضغط على زر الإرسال داخل WhatsApp لإتمام الإرسال.
      </p>
    </div>
  );
});
