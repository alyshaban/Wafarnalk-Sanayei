import Link from "next/link";
import Image from "next/image";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import type { PublicCategory } from "@/types/database";

interface CategoryGridCardProps {
  category: PublicCategory;
}

export function CategoryGridCard({ category }: CategoryGridCardProps) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group flex flex-col rounded-2xl border border-border bg-surface p-3.5 transition-colors hover:border-secondary sm:p-4"
    >
      <div className="flex items-center gap-2.5">
        {category.image_url ? (
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-border bg-surface-elevated sm:h-10 sm:w-10">
            <Image
              src={category.image_url}
              alt={category.name}
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-accent sm:h-10 sm:w-10">
            <ServiceIcon name={category.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
        )}
        <h3 className="min-w-0 truncate text-sm font-bold text-text transition-colors group-hover:text-accent sm:text-base">
          {category.name}
        </h3>
      </div>

      <p className="mt-2.5 truncate text-xs text-muted">
        {category.description ?? `استعرض خدمات ${category.name}`}
      </p>
    </Link>
  );
}
