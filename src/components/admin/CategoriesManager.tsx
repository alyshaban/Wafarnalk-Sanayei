"use client";

import { useState, useTransition } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { AdminModal } from "@/components/admin/AdminModal";
import { ConfirmDeleteModal } from "@/components/admin/ConfirmDeleteModal";
import { IconPicker } from "@/components/admin/IconPicker";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Alert } from "@/components/ui/Alert";
import {
  createCategoryAction,
  deleteCategoryAction,
  toggleCategoryActiveAction,
  updateCategoryAction,
} from "@/features/admin/actions";
import type { Category } from "@/types/database";

type AdminCategoryItem = Pick<
  Category,
  "id" | "name" | "slug" | "description" | "icon" | "is_active" | "sort_order"
>;

interface CategoriesManagerProps {
  categories: AdminCategoryItem[];
}

export function CategoriesManager({ categories }: CategoriesManagerProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminCategoryItem | null>(null);
  const [deleting, setDeleting] = useState<AdminCategoryItem | null>(null);
  const [icon, setIcon] = useState("briefcase");
  const [errorMsg, setErrorMsg] = useState("");
  const [actionError, setActionError] = useState("");
  const [isPending, startTransition] = useTransition();

  const openCreate = () => {
    setEditing(null);
    setIcon("briefcase");
    setErrorMsg("");
    setModalOpen(true);
  };

  const openEdit = (category: AdminCategoryItem) => {
    setEditing(category);
    setIcon(category.icon ?? "briefcase");
    setErrorMsg("");
    setModalOpen(true);
  };

  const handleSubmit = (formData: FormData) => {
    setErrorMsg("");
    startTransition(async () => {
      try {
        if (editing) {
          await updateCategoryAction(editing.id, formData);
        } else {
          await createCategoryAction(formData);
        }
        setModalOpen(false);
      } catch (err) {
        setErrorMsg(
          err instanceof Error ? err.message : "تعذر حفظ التصنيف، تأكد من البيانات."
        );
      }
    });
  };

  const handleToggle = (category: AdminCategoryItem) => {
    setActionError("");
    startTransition(async () => {
      try {
        await toggleCategoryActiveAction(category.id, !category.is_active);
      } catch (err) {
        setActionError(
          err instanceof Error ? err.message : "تعذر تحديث حالة التصنيف."
        );
      }
    });
  };

  const handleConfirmDelete = () => {
    if (!deleting) return;
    setActionError("");
    startTransition(async () => {
      try {
        await deleteCategoryAction(deleting.id);
        setDeleting(null);
      } catch (err) {
        setActionError(
          err instanceof Error ? err.message : "تعذر حذف التصنيف."
        );
        setDeleting(null);
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-text">إدارة التصنيفات</h1>
          <p className="mt-1 text-xs text-muted">
            أضف وعدّل التصنيفات واختر الأيقونة المناسبة لكل مهنة.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-[#17231E] transition-colors hover:bg-accent-light"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>إضافة تصنيف</span>
        </button>
      </div>

      {actionError ? (
        <Alert variant="error" onDismiss={() => setActionError("")}>
          {actionError}
        </Alert>
      ) : null}

      {categories.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-muted">
          لا توجد تصنيفات مضافة حالياً.
        </div>
      ) : (
        <div className="space-y-3">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4"
            >
              <div className="flex items-center gap-3">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-accent">
                  <ServiceIcon name={cat.icon} className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-bold text-text">{cat.name}</h2>
                  <p className="text-xs text-muted">
                    Slug: {cat.slug} • الترتيب: {cat.sort_order} •{" "}
                    <span className={cat.is_active ? "text-secondary" : "text-red-400"}>
                      {cat.is_active ? "نشط" : "معطل"}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(cat)}
                  className="inline-flex items-center gap-1 rounded-xl border border-border bg-bg px-3 py-1.5 text-xs font-semibold text-text hover:border-accent"
                >
                  <Pencil className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>تعديل</span>
                </button>
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => handleToggle(cat)}
                  className="rounded-xl border border-border bg-bg px-3 py-1.5 text-xs font-semibold text-text hover:border-accent disabled:opacity-50"
                >
                  {cat.is_active ? "تعطيل" : "تفعيل"}
                </button>
                <button
                  type="button"
                  onClick={() => setDeleting(cat)}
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

      {/* Add / Edit Modal */}
      <AdminModal
        isOpen={modalOpen}
        title={editing ? `تعديل التصنيف: ${editing.name}` : "إضافة تصنيف جديد"}
        onClose={() => setModalOpen(false)}
      >
        <form key={editing?.id ?? "new"} action={handleSubmit} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-text">
                اسم التصنيف <span className="text-accent">*</span>
              </label>
              <input
                name="name"
                required
                defaultValue={editing?.name ?? ""}
                placeholder="مثال: سباكة"
                className="w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm text-text"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-text">
                Slug (بالإنجليزية) <span className="text-accent">*</span>
              </label>
              <input
                name="slug"
                required
                dir="ltr"
                defaultValue={editing?.slug ?? ""}
                placeholder="plumbing"
                className="w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm text-text"
              />
            </div>
          </div>

          <IconPicker value={icon} onChange={setIcon} />

          <div>
            <label className="mb-1 block text-xs font-semibold text-text">
              وصف مختصر (اختياري)
            </label>
            <textarea
              name="description"
              rows={2}
              defaultValue={editing?.description ?? ""}
              placeholder="وصف قصير للتصنيف..."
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
              {isPending ? "جاري الحفظ..." : editing ? "حفظ التعديلات" : "إضافة التصنيف"}
            </button>
          </div>
        </form>
      </AdminModal>

      {/* Global Confirm Delete Modal */}
      <ConfirmDeleteModal
        isOpen={Boolean(deleting)}
        title="تأكيد حذف التصنيف"
        description={
          deleting
            ? `هل أنت متأكد من حذف تصنيف «${deleting.name}»؟ سيتم أيضاً حذف جميع الخدمات المرتبطة بهذا التصنيف تلقائياً.`
            : ""
        }
        isLoading={isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
}
