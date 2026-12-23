import type { Metadata } from "next";
import { getPublicCategories } from "@/features/public/queries";
import { CategoryGridCard } from "@/components/services/CategoryGridCard";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "التصنيفات",
  description: "تصفح جميع تصنيفات الصيانة والإصلاح المتاحة في محافظة السويس.",
  alternates: {
    canonical: "/categories",
  },
  openGraph: {
    url: "/categories",
    title: "التصنيفات | وفرنالك صنايعي",
    description: "تصفح جميع تصنيفات الصيانة والإصلاح المتاحة في محافظة السويس.",
  },
};

export default async function CategoriesPage() {
  const categories = await getPublicCategories();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text sm:text-3xl">جميع التصنيفات</h1>
        <p className="mt-1.5 text-sm text-muted sm:text-base">
          اختر التصنيف المطلوب لاختيار الخدمة وتقديم طلبك
        </p>
      </div>

      {categories.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-8 text-center text-muted">
          لا توجد تصنيفات نشطة حالياً.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryGridCard key={category.id} category={category} />
          ))}
        </div>
      )}
    </div>
  );
}
