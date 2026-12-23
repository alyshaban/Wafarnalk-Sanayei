import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  getPublicCategories,
  getPublicServices,
} from "@/features/public/queries";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { CategoryServiceSelector } from "@/components/services/CategoryServiceSelector";

export const revalidate = 3600;

export async function generateStaticParams() {
  const categories = await getPublicCategories();
  return categories.map((category) => ({ slug: category.slug }));
}

interface CategoryDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CategoryDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getPublicCategories();
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    return {
      title: "التصنيف غير موجود",
      robots: { index: false, follow: false },
    };
  }

  const description =
    category.description ??
    `خدمات ${category.name} في محافظة السويس عبر وفرنالك صنايعي.`;
  const canonicalPath = `/categories/${category.slug}`;

  return {
    title: category.name,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      url: canonicalPath,
      title: `${category.name} | وفرنالك صنايعي`,
      description,
    },
  };
}

export default async function CategoryDetailPage({
  params,
}: CategoryDetailPageProps) {
  const { slug } = await params;
  const [categories, services] = await Promise.all([
    getPublicCategories(),
    getPublicServices(),
  ]);

  const category = categories.find((c) => c.slug === slug);
  if (!category) {
    notFound();
  }

  const categoryServices = services.filter((s) => s.category_id === category.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href="/categories"
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-text"
      >
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
        <span>العودة إلى التصنيفات</span>
      </Link>

      <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
        <div className="flex items-center gap-3.5 border-b border-border pb-5">
          {category.image_url ? (
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-border bg-surface-elevated">
              <Image
                src={category.image_url}
                alt={category.name}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-accent">
              <ServiceIcon name={category.icon} className="h-6 w-6" />
            </div>
          )}
          <div>
            <h1 className="text-xl font-bold text-text sm:text-2xl">
              {category.name}
            </h1>
            {category.description ? (
              <p className="mt-1 text-sm text-muted">{category.description}</p>
            ) : null}
          </div>
        </div>

        <CategoryServiceSelector
          categoryId={category.id}
          categoryName={category.name}
          services={categoryServices}
        />
      </div>
    </div>
  );
}
