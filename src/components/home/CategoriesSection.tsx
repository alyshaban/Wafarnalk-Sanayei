import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CategoryGridCard } from "@/components/services/CategoryGridCard";
import type { PublicCategory } from "@/types/database";

interface CategoriesSectionProps {
  categories: PublicCategory[];
}

const HOMEPAGE_CATEGORIES_LIMIT = 6;

export function CategoriesSection({ categories }: CategoriesSectionProps) {
  const visibleCategories = categories.slice(0, HOMEPAGE_CATEGORIES_LIMIT);

  return (
    <section id="categories" className="border-b border-border bg-bg py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-text sm:text-2xl">التصنيفات</h2>
            <p className="mt-1 text-xs text-muted sm:text-sm">
              اختر التصنيف المطلوب لاستعراض خدماته أو تقديم طلب
            </p>
          </div>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-accent transition-colors hover:border-accent/60 hover:text-accent-light sm:text-sm"
          >
            <span>كل التصنيفات</span>
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {visibleCategories.length === 0 ? (
          <p className="rounded-2xl border border-border bg-surface p-6 text-center text-sm text-muted">
            لا توجد تصنيفات متاحة حالياً.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {visibleCategories.map((category) => (
              <CategoryGridCard key={category.id} category={category} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
