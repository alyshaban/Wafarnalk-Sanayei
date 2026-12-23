"use client";

import { useMemo, useState, useTransition } from "react";
import { ChevronDown, Pencil, Plus, Trash2 } from "lucide-react";
import { AdminModal } from "@/components/admin/AdminModal";
import { ConfirmDeleteModal } from "@/components/admin/ConfirmDeleteModal";
import { IconPicker } from "@/components/admin/IconPicker";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Alert } from "@/components/ui/Alert";
import {
  createServiceAction,
  deleteServiceAction,
  toggleServiceActiveAction,
  toggleServiceFeaturedAction,
  updateServiceAction,
} from "@/features/admin/actions";
import type { Service } from "@/types/database";

interface CategoryOption {
  id: string;
  name: string;
  icon: string | null;
}

type AdminServiceItem = Pick<
  Service,
  | "id"
  | "category_id"
  | "name"
  | "slug"
  | "description"
  | "icon"
  | "is_active"
  | "is_featured"
  | "sort_order"
>;

interface ServicesManagerProps {
  services: AdminServiceItem[];
  categories: CategoryOption[];
}

export function ServicesManager({ services, categories }: ServicesManagerProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminServiceItem | null>(null);
  const [presetCategoryId, setPresetCategoryId] = useState<string>("");
  const [deleting, setDeleting] = useState<AdminServiceItem | null>(null);
  const [icon, setIcon] = useState("wrench");
  const [errorMsg, setErrorMsg] = useState("");
  const [actionError, setActionError] = useState("");
  const [isPending, startTransition] = useTransition();

  const [openCategoryIds, setOpenCategoryIds] = useState<Set<string>>(() =>
    categories[0] ? new Set([categories[0].id]) : new Set()
  );

  const servicesByCategory = useMemo(() => {
    const map = new Map<string, AdminServiceItem[]>();
    for (const srv of services) {
      const list = map.get(srv.category_id);
      if (list) list.push(srv);
      else map.set(srv.category_id, [srv]);
    }
    return map;
  }, [services]);

  const allExpanded =
    categories.length > 0 &&
    categories.every((c) => openCategoryIds.has(c.id));

  const toggleCategory = (categoryId: string) => {
    setOpenCategoryIds((prev) => {
      const next = new Set(prev);
      if (next.has(categoryId)) next.delete(categoryId);
      else next.add(categoryId);
      return next;
    });
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenCategoryIds(new Set());
    } else {
      setOpenCategoryIds(new Set(categories.map((c) => c.id)));
    }
  };

  const openCreate = (categoryId = "") => {
    setEditing(null);
    setPresetCategoryId(categoryId);
    setIcon("wrench");
    setErrorMsg("");
    setModalOpen(true);
  };

  const openEdit = (service: AdminServiceItem) => {
    setEditing(service);
    setPresetCategoryId(service.category_id);
    setIcon(service.icon ?? "wrench");
    setErrorMsg("");
    setModalOpen(true);
  };

  const handleSubmit = (formData: FormData) => {
    setErrorMsg("");
    const targetCategoryId = String(formData.get("category_id") ?? "");
    startTransition(async () => {
      try {
        if (editing) {
          await updateServiceAction(editing.id, formData);
        } else {
          await createServiceAction(formData);
        }
        if (targetCategoryId) {
          setOpenCategoryIds((prev) => new Set(prev).add(targetCategoryId));
        }
        setModalOpen(false);
      } catch (err) {
        setErrorMsg(
          err instanceof Error ? err.message : "تعذر حفظ الخدمة، تأكد من البيانات."
        );
      }
    });
  };

  const handleToggleActive = (service: AdminServiceItem) => {
    setActionError("");
    startTransition(async () => {
      try {
        await toggleServiceActiveAction(service.id, !service.is_active);
      } catch (err) {
        setActionError(
          err instanceof Error ? err.message : "تعذر تحديث حالة الخدمة."
        );
      }
    });
  };

  const handleToggleFeatured = (service: AdminServiceItem) => {
    setActionError("");
    startTransition(async () => {
      try {
        await toggleServiceFeaturedAction(
          service.id,
          !service.is_featured,
          service.sort_order
        );
      } catch (err) {
        setActionError(
          err instanceof Error ? err.message : "تعذر تحديث تمييز الخدمة."
        );
      }
    });
  };

  const handleConfirmDelete = () => {
    if (!deleting) return;
    setActionError("");
    startTransition(async () => {
      try {
        await deleteServiceAction(deleting.id);
        setDeleting(null);
      } catch (err) {
        setActionError(
          err instanceof Error ? err.message : "تعذر حذف الخدمة."
        );
        setDeleting(null);
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-text">إدارة الخدمات</h1>
          <p className="mt-1 text-xs text-muted">
            اختر أي تصنيف لفتحه وإدارة الخدمات التابعة له بسهولة.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.length > 1 ? (
            <button
              type="button"
              onClick={toggleAll}
              className="rounded-xl border border-border bg-surface px-3.5 py-2.5 text-xs font-semibold text-text transition-colors hover:border-accent/60"
            >
              {allExpanded ? "طي الكل" : "فتح الكل"}
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => openCreate()}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-[#17231E] transition-colors hover:bg-accent-light"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>إضافة خدمة</span>
          </button>
        </div>
      </div>

      {actionError ? (
        <Alert variant="error" onDismiss={() => setActionError("")}>
          {actionError}
        </Alert>
      ) : null}

      {categories.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-muted">
          لا توجد تصنيفات مضافة حالياً. أضف تصنيفاً أولاً لإضافة الخدمات.
        </div>
      ) : (
        <div className="space-y-3">
          {categories.map((category) => {
            const catServices = servicesByCategory.get(category.id) ?? [];
            const isOpen = openCategoryIds.has(category.id);

            return (
              <section
                key={category.id}
                className="overflow-hidden rounded-2xl border border-border bg-surface"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleCategory(category.id)}
                    aria-expanded={isOpen}
                    className="flex min-w-0 flex-1 items-center gap-3 text-right"
                  >
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-accent">
                      <ServiceIcon name={category.icon} className="h-4 w-4" />
                    </div>
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                      <h2 className="truncate text-base font-bold text-text">
                        {category.name}
                      </h2>
                      <span className="rounded-lg border border-border bg-bg px-2 py-0.5 text-[11px] font-semibold text-muted">
                        {catServices.length}{" "}
                        {catServices.length === 1 ? "خدمة" : "خدمات"}
                      </span>
                    </div>
                    <ChevronDown
                      className={`mr-auto h-4 w-4 shrink-0 text-accent transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => openCreate(category.id)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-border bg-bg px-3 py-1.5 text-xs font-semibold text-accent transition-colors hover:border-accent"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>إضافة خدمة</span>
                  </button>
                </div>

                {isOpen ? (
                  <div className="border-t border-border bg-bg/50 p-3 sm:p-4">
                    {catServices.length === 0 ? (
                      <p className="py-4 text-center text-xs text-muted">
                        لا توجد خدمات داخل هذا التصنيف بعد.
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {catServices.map((srv) => (
                          <div
                            key={srv.id}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4"
                          >
                            <div className="flex items-center gap-3">
                              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-accent">
                                <ServiceIcon name={srv.icon} className="h-5 w-5" />
                              </div>
                              <div>
                                <h3 className="font-bold text-text">{srv.name}</h3>
                                <p className="text-xs text-muted">
                                  الترتيب: {srv.sort_order} •{" "}
                                  <span
                                    className={
                                      srv.is_active ? "text-secondary" : "text-red-400"
                                    }
                                  >
                                    {srv.is_active ? "نشطة" : "معطلة"}
                                  </span>{" "}
                                  • {srv.is_featured ? "مميزة" : "عادية"}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => openEdit(srv)}
                                className="inline-flex items-center gap-1 rounded-xl border border-border bg-bg px-3 py-1.5 text-xs font-semibold text-text hover:border-accent"
                              >
                                <Pencil
                                  className="h-3.5 w-3.5 text-accent"
                                  aria-hidden="true"
                                />
                                <span>تعديل</span>
                              </button>
                              <button
                                type="button"
                                disabled={isPending}
                                onClick={() => handleToggleFeatured(srv)}
                                className="rounded-xl border border-border bg-bg px-3 py-1.5 text-xs font-semibold text-accent hover:border-accent disabled:opacity-50"
                              >
                                {srv.is_featured ? "إلغاء التمييز" : "تمييز"}
                              </button>
                              <button
                                type="button"
                                disabled={isPending}
                                onClick={() => handleToggleActive(srv)}
                                className="rounded-xl border border-border bg-bg px-3 py-1.5 text-xs font-semibold text-text hover:border-accent disabled:opacity-50"
                              >
                                {srv.is_active ? "تعطيل" : "تفعيل"}
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleting(srv)}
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
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      <AdminModal
        isOpen={modalOpen}
        title={editing ? `تعديل الخدمة: ${editing.name}` : "إضافة خدمة جديدة"}
        onClose={() => setModalOpen(false)}
      >
        <form key={editing?.id ?? `new-${presetCategoryId}`} action={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-text">
              التصنيف <span className="text-accent">*</span>
            </label>
            <select
              name="category_id"
              required
              defaultValue={editing?.category_id ?? presetCategoryId}
              className="w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm text-text"
            >
              <option value="">اختر التصنيف</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-text">
                اسم الخدمة <span className="text-accent">*</span>
              </label>
              <input
                name="name"
                required
                defaultValue={editing?.name ?? ""}
                placeholder="مثال: كشف تسريبات المياه"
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
                placeholder="water-leak-repair"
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
              placeholder="وصف قصير للخدمة..."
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

            <div className="flex items-center gap-4 text-sm text-text">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="is_active"
                  defaultChecked={editing ? editing.is_active : true}
                />
                <span>نشطة</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="is_featured"
                  defaultChecked={editing ? editing.is_featured : false}
                />
                <span>مميزة</span>
              </label>
            </div>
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
              {isPending ? "جاري الحفظ..." : editing ? "حفظ التعديلات" : "إضافة الخدمة"}
            </button>
          </div>
        </form>
      </AdminModal>

      {/* Global Confirm Delete Modal */}
      <ConfirmDeleteModal
        isOpen={Boolean(deleting)}
        title="تأكيد حذف الخدمة"
        description={
          deleting
            ? `هل أنت متأكد من حذف خدمة «${deleting.name}»؟ لن تظهر في الموقع العام بعد الحذف.`
            : ""
        }
        isLoading={isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
}
