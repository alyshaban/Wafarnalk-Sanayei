import { cache } from "react";
import { unstable_cache } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import type {
  ProjectSettings,
  PublicArea,
  PublicCategory,
  PublicFaq,
  PublicService,
} from "@/types/database";

export const CACHE_TAGS = {
  categories: "public-categories",
  services: "public-services",
  areas: "public-areas",
  faqs: "public-faqs",
  settings: "public-settings",
} as const;

export const PUBLIC_CACHE_REVALIDATE_SECONDS = 3600; // 1 hour; instant updates via revalidateTag

const DEFAULT_SOCIAL_LINKS = {
  facebook: "",
  tiktok: "",
  instagram: "",
};

const DEFAULT_SETTINGS: ProjectSettings = {
  id: 1,
  project_name: "وفرنالك صنايعي",
  whatsapp_number: "201000000000",
  social_links: DEFAULT_SOCIAL_LINKS,
  updated_at: new Date(0).toISOString(),
};

const fetchCachedCategories = unstable_cache(
  async (): Promise<PublicCategory[]> => {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("categories")
      .select("id, name, slug, description, icon, image_url, sort_order")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (error) {
      throw new Error(`Failed to fetch public categories: ${error.message}`);
    }
    return data ?? [];
  },
  ["public-categories-v1"],
  {
    tags: [CACHE_TAGS.categories],
    revalidate: PUBLIC_CACHE_REVALIDATE_SECONDS,
  }
);

const fetchCachedServices = unstable_cache(
  async (): Promise<PublicService[]> => {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("services")
      .select(
        "id, category_id, name, slug, description, icon, image_url, is_featured, sort_order"
      )
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (error) {
      throw new Error(`Failed to fetch public services: ${error.message}`);
    }
    return data ?? [];
  },
  ["public-services-v1"],
  {
    tags: [CACHE_TAGS.services],
    revalidate: PUBLIC_CACHE_REVALIDATE_SECONDS,
  }
);

const fetchCachedAreas = unstable_cache(
  async (): Promise<PublicArea[]> => {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("areas")
      .select("id, name, sort_order")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (error) {
      throw new Error(`Failed to fetch public areas: ${error.message}`);
    }
    return data ?? [];
  },
  ["public-areas-v1"],
  {
    tags: [CACHE_TAGS.areas],
    revalidate: PUBLIC_CACHE_REVALIDATE_SECONDS,
  }
);

const fetchCachedFaqs = unstable_cache(
  async (): Promise<PublicFaq[]> => {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("faqs")
      .select("id, question, answer, sort_order")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (error) {
      throw new Error(`Failed to fetch public faqs: ${error.message}`);
    }
    return data ?? [];
  },
  ["public-faqs-v1"],
  {
    tags: [CACHE_TAGS.faqs],
    revalidate: PUBLIC_CACHE_REVALIDATE_SECONDS,
  }
);

const fetchCachedSettings = unstable_cache(
  async (): Promise<ProjectSettings> => {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("project_settings")
      .select("id, project_name, whatsapp_number, social_links, updated_at")
      .eq("id", 1)
      .maybeSingle();

    if (error) {
      throw new Error(`Failed to fetch project settings: ${error.message}`);
    }

    if (!data) return DEFAULT_SETTINGS;

    const rawSocial = (data.social_links ?? {}) as Partial<
      ProjectSettings["social_links"]
    >;
    return {
      ...data,
      social_links: {
        facebook: typeof rawSocial.facebook === "string" ? rawSocial.facebook : "",
        tiktok: typeof rawSocial.tiktok === "string" ? rawSocial.tiktok : "",
        instagram:
          typeof rawSocial.instagram === "string" ? rawSocial.instagram : "",
      },
    };
  },
  ["public-settings-v1"],
  {
    tags: [CACHE_TAGS.settings],
    revalidate: PUBLIC_CACHE_REVALIDATE_SECONDS,
  }
);

export const getPublicCategories = cache(async (): Promise<PublicCategory[]> => {
  return fetchCachedCategories();
});

export const getPublicServices = cache(async (): Promise<PublicService[]> => {
  const [categories, services] = await Promise.all([
    fetchCachedCategories(),
    fetchCachedServices(),
  ]);
  const activeCategoryIds = new Set(categories.map((c) => c.id));
  return services.filter((service) => activeCategoryIds.has(service.category_id));
});

export const getPublicAreas = cache(async (): Promise<PublicArea[]> => {
  return fetchCachedAreas();
});

export const getPublicFaqs = cache(async (): Promise<PublicFaq[]> => {
  return fetchCachedFaqs();
});

export const getProjectSettings = cache(async (): Promise<ProjectSettings> => {
  return fetchCachedSettings();
});
