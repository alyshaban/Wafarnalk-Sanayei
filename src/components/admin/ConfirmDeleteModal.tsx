"use client";

import { AlertTriangle } from "lucide-react";
import { AdminModal } from "@/components/admin/AdminModal";

interface ConfirmDeleteModalProps {
  isOpen: boolean;
  title?: string;
  description: string;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDeleteModal({
  isOpen,
  title = "تأكيد الحذف",
  description,
  isLoading = false,
  onConfirm,
  onCancel,
}: ConfirmDeleteModalProps) {
  return (
    <AdminModal isOpen={isOpen} title={title} onClose={onCancel}>
      <div className="space-y-4">
        <div className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-sm text-text">
          <AlertTriangle
            className="mt-0.5 h-5 w-5 shrink-0 text-red-400"
            aria-hidden="true"
          />
          <p className="leading-relaxed">{description}</p>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="rounded-xl border border-border bg-bg px-4 py-2 text-sm font-semibold text-text hover:border-secondary disabled:opacity-50"
          >
            إلغاء
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className="rounded-xl bg-red-600 px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-red-700 disabled:opacity-50"
          >
            {isLoading ? "جاري الحذف..." : "تأكيد الحذف"}
          </button>
        </div>
      </div>
    </AdminModal>
  );
}
