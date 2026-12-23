"use client";

import { useState, useTransition } from "react";
import { HelpCircle, Pencil, Plus, Trash2 } from "lucide-react";
import { AdminModal } from "@/components/admin/AdminModal";
import { ConfirmDeleteModal } from "@/components/admin/ConfirmDeleteModal";
import { Alert } from "@/components/ui/Alert";
import {
  createFaqAction,
  deleteFaqAction,
  toggleFaqActiveAction,
  updateFaqAction,
} from "@/features/admin/actions";
import type { Faq } from "@/types/database";

type AdminFaqItem = Pick<
  Faq,
  "id" | "question" | "answer" | "is_active" | "sort_order"
>;

interface FaqsManagerProps {
  faqs: AdminFaqItem[];
}

export function FaqsManager({ faqs }: FaqsManagerProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminFaqItem | null>(null);
  const [deleting, setDeleting] = useState<AdminFaqItem | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [actionError, setActionError] = useState("");
  const [isPending, startTransition] = useTransition();

  const openCreate = () => {
    setEditing(null);
    setErrorMsg("");
    setModalOpen(true);
  };

  const openEdit = (faq: AdminFaqItem) => {
    setEditing(faq);
    setErrorMsg("");
    setModalOpen(true);
  };

  const handleSubmit = (formData: FormData) => {
    setErrorMsg("");
    startTransition(async () => {
      try {
        if (editing) {
          await updateFaqAction(editing.id, formData);
        } else {
          await createFaqAction(formData);
        }
        setModalOpen(false);
      } catch (err) {
        setErrorMsg(
          err instanceof Error ? err.message : "تعذر حفظ السؤال، تأكد من البيانات."
        );
      }
    });
  };

  const handleToggle = (faq: AdminFaqItem) => {
    setActionError("");
    startTransition(async () => {
      try {
        await toggleFaqActiveAction(faq.id, !faq.is_active);
      } catch (err) {
        setActionError(
          err instanceof Error ? err.message : "تعذر تحديث حالة السؤال."
        );
      }
    });
  };

  const handleConfirmDelete = () => {
    if (!deleting) return;
    setActionError("");
    startTransition(async () => {
      try {
        await deleteFaqAction(deleting.id);
        setDeleting(null);
      } catch (err) {
        setActionError(
          err instanceof Error ? err.message : "تعذر حذف السؤال."
        );
        setDeleting(null);
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-text">إدارة الأسئلة الشائعة</h1>
          <p className="mt-1 text-xs text-muted">
            أضف وعدّل الأسئلة وإجاباتها التي تظهر في الصفحة الرئيسية.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-[#17231E] transition-colors hover:bg-accent-light"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>إضافة سؤال</span>
        </button>
      </div>

      {actionError ? (
        <Alert variant="error" onDismiss={() => setActionError("")}>
          {actionError}
        </Alert>
      ) : null}

      {faqs.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-muted">
          لا توجد أسئلة شائعة مضافة حالياً.
        </div>
      ) : (
        <div className="space-y-3">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-border bg-surface p-4"
            >
              <div className="flex max-w-2xl items-start gap-3">
                <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-accent">
                  <HelpCircle className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-bold text-text">{faq.question}</h2>
                  <p className="mt-1 text-sm text-muted">{faq.answer}</p>
                  <p className="mt-1 text-xs text-muted">
                    الترتيب: {faq.sort_order} •{" "}
                    <span className={faq.is_active ? "text-secondary" : "text-red-400"}>
                      {faq.is_active ? "نشط" : "معطل"}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(faq)}
                  className="inline-flex items-center gap-1 rounded-xl border border-border bg-bg px-3 py-1.5 text-xs font-semibold text-text hover:border-accent"
                >
                  <Pencil className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>تعديل</span>
                </button>
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => handleToggle(faq)}
                  className="rounded-xl border border-border bg-bg px-3 py-1.5 text-xs font-semibold text-text hover:border-accent disabled:opacity-50"
                >
                  {faq.is_active ? "تعطيل" : "تفعيل"}
                </button>
                <button
                  type="button"
                  onClick={() => setDeleting(faq)}
                  className="inline-flex items-center gap-1 rounded-xl border border-border bg-bg px-3 py-1.5 text-xs font-semibold text-red-400 hover:border-red-500"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>حذف</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <AdminModal
        isOpen={modalOpen}
        title={editing ? "تعديل السؤال الشائع" : "إضافة سؤال شائع"}
        onClose={() => setModalOpen(false)}
      >
        <form key={editing?.id ?? "new"} action={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-text">
              السؤال <span className="text-accent">*</span>
            </label>
            <input
              name="question"
              required
              defaultValue={editing?.question ?? ""}
              placeholder="اكتب السؤال هنا..."
              className="w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm text-text"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-text">
              الإجابة <span className="text-accent">*</span>
            </label>
            <textarea
              name="answer"
              required
              rows={3}
              defaultValue={editing?.answer ?? ""}
              placeholder="اكتب الإجابة بوضوح..."
              className="w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm text-text"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <label className="text-xs font-semibold text-text">الترتيب:</label>
              <input
                name="sort_order"
                type="number"
                defaultValue={editing?.sort_order ?? 0}
                className="w-24 rounded-xl border border-border bg-bg px-3 py-1.5 text-sm text-text"
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-text">
              <input
                type="checkbox"
                name="is_active"
                defaultChecked={editing ? editing.is_active : true}
              />
              <span>نشط</span>
            </label>
          </div>

          {errorMsg ? (
            <Alert variant="error" compact>
              {errorMsg}
            </Alert>
          ) : null}

          <div className="flex items-center justify-end gap-2.5 border-t border-border pt-4">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-border bg-bg px-4 py-2 text-sm font-semibold text-text"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="rounded-xl bg-accent px-5 py-2 text-sm font-bold text-[#17231E] hover:bg-accent-light disabled:opacity-50"
            >
              {isPending ? "جاري الحفظ..." : editing ? "حفظ التعديلات" : "إضافة السؤال"}
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmDeleteModal
        isOpen={Boolean(deleting)}
        title="تأكيد حذف السؤال"
        description={
          deleting ? `هل أنت متأكد من حذف سؤال «${deleting.question}»؟` : ""
        }
        isLoading={isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
}
