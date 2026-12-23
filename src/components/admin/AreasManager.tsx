"use client";

import { useState, useTransition } from "react";
import { MapPin, Pencil, Plus, Trash2 } from "lucide-react";
import { AdminModal } from "@/components/admin/AdminModal";
import { ConfirmDeleteModal } from "@/components/admin/ConfirmDeleteModal";
import { Alert } from "@/components/ui/Alert";
import {
  createAreaAction,
  deleteAreaAction,
  toggleAreaActiveAction,
  updateAreaAction,
} from "@/features/admin/actions";
import type { Area } from "@/types/database";

type AdminAreaItem = Pick<Area, "id" | "name" | "is_active" | "sort_order">;

interface AreasManagerProps {
  areas: AdminAreaItem[];
}

export function AreasManager({ areas }: AreasManagerProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminAreaItem | null>(null);
  const [deleting, setDeleting] = useState<AdminAreaItem | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [actionError, setActionError] = useState("");
  const [isPending, startTransition] = useTransition();

  const openCreate = () => {
    setEditing(null);
    setErrorMsg("");
    setModalOpen(true);
  };

  const openEdit = (area: AdminAreaItem) => {
    setEditing(area);
    setErrorMsg("");
    setModalOpen(true);
  };

  const handleSubmit = (formData: FormData) => {
    setErrorMsg("");
    startTransition(async () => {
      try {
        if (editing) {
          await updateAreaAction(editing.id, formData);
        } else {
          await createAreaAction(formData);
        }
        setModalOpen(false);
      } catch (err) {
        setErrorMsg(
          err instanceof Error ? err.message : "تعذر حفظ المنطقة، تأكد من البيانات."
        );
      }
    });
  };

  const handleToggle = (area: AdminAreaItem) => {
    setActionError("");
    startTransition(async () => {
      try {
        await toggleAreaActiveAction(area.id, !area.is_active);
      } catch (err) {
        setActionError(
          err instanceof Error ? err.message : "تعذر تحديث حالة المنطقة."
        );
      }
    });
  };

  const handleConfirmDelete = () => {
    if (!deleting) return;
    setActionError("");
    startTransition(async () => {
      try {
        await deleteAreaAction(deleting.id);
        setDeleting(null);
      } catch (err) {
        setActionError(
          err instanceof Error ? err.message : "تعذر حذف المنطقة."
        );
        setDeleting(null);
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-text">إدارة المناطق (السويس)</h1>
          <p className="mt-1 text-xs text-muted">
            أضف وعدّل الأحياء والمناطق المتاحة في نموذج الطلب.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-[#17231E] transition-colors hover:bg-accent-light"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>إضافة منطقة</span>
        </button>
      </div>

      {actionError ? (
        <Alert variant="error" onDismiss={() => setActionError("")}>
          {actionError}
        </Alert>
      ) : null}

      {areas.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-muted">
          لا توجد مناطق مضافة حالياً.
        </div>
      ) : (
        <div className="space-y-3">
          {areas.map((area) => (
            <div
              key={area.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4"
            >
              <div className="flex items-center gap-3">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-accent">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-bold text-text">{area.name}</h2>
                  <p className="text-xs text-muted">
                    الترتيب: {area.sort_order} •{" "}
                    <span className={area.is_active ? "text-secondary" : "text-red-400"}>
                      {area.is_active ? "نشطة" : "معطلة"}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(area)}
                  className="inline-flex items-center gap-1 rounded-xl border border-border bg-bg px-3 py-1.5 text-xs font-semibold text-text hover:border-accent"
                >
                  <Pencil className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>تعديل</span>
                </button>
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => handleToggle(area)}
                  className="rounded-xl border border-border bg-bg px-3 py-1.5 text-xs font-semibold text-text hover:border-accent disabled:opacity-50"
                >
                  {area.is_active ? "تعطيل" : "تفعيل"}
                </button>
                <button
                  type="button"
                  onClick={() => setDeleting(area)}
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
        title={editing ? `تعديل المنطقة: ${editing.name}` : "إضافة منطقة جديدة"}
        onClose={() => setModalOpen(false)}
      >
        <form key={editing?.id ?? "new"} action={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-text">
              اسم المنطقة <span className="text-accent">*</span>
            </label>
            <input
              name="name"
              required
              defaultValue={editing?.name ?? ""}
              placeholder="مثال: حي فيصل"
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
              <span>نشطة</span>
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
              {isPending ? "جاري الحفظ..." : editing ? "حفظ التعديلات" : "إضافة المنطقة"}
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmDeleteModal
        isOpen={Boolean(deleting)}
        title="تأكيد حذف المنطقة"
        description={
          deleting
            ? `هل أنت متأكد من حذف منطقة «${deleting.name}»؟ لن تظهر في قائمة المناطق للعملاء.`
            : ""
        }
        isLoading={isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
}
