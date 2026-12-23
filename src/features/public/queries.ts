import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/public";
import type {
  ProjectSettings,
  PublicArea,
  PublicCategory,
  PublicFaq,
  PublicService,
} from "@/types/database";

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

export const getPublicCategories = cache(async (): Promise<PublicCategory[]> => {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug, description, icon, image_url, sort_order")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error || !data) return [];
  return data;
});

export const getPublicServices = cache(async (): Promise<PublicService[]> => {
  const supabase = createPublicClient();
  const [categories, { data, error }] = await Promise.all([
    getPublicCategories(),
    supabase
      .from("services")
      .select("id, category_id, name, slug, description, icon, image_url, is_featured, sort_order")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
  ]);

  if (error || !data) return [];
  const activeCategoryIds = new Set(categories.map((c) => c.id));
  return data.filter((service) => activeCategoryIds.has(service.category_id));
});

export const getFeaturedServices = cache(async (): Promise<PublicService[]> => {
  const supabase = createPublicClient();
  const [categories, { data, error }] = await Promise.all([
    getPublicCategories(),
    supabase
      .from("services")
      .select("id, category_id, name, slug, description, icon, image_url, is_featured, sort_order")
      .eq("is_active", true)
      .eq("is_featured", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
  ]);

  if (error || !data) return [];
  const activeCategoryIds = new Set(categories.map((c) => c.id));
  return data.filter((service) => activeCategoryIds.has(service.category_id));
});

export const getPublicAreas = cache(async (): Promise<PublicArea[]> => {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("areas")
    .select("id, name, sort_order")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error || !data) return [];
  return data;
});

export const getPublicFaqs = cache(async (): Promise<PublicFaq[]> => {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("faqs")
    .select("id, question, answer, sort_order")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error || !data) return [];
  return data;
});

export const getProjectSettings = cache(async (): Promise<ProjectSettings> => {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("project_settings")
    .select("id, project_name, whatsapp_number, social_links, updated_at")
    .eq("id", 1)
    .maybeSingle();

  if (error || !data) return DEFAULT_SETTINGS;

  const rawSocial = (data.social_links ?? {}) as Partial<ProjectSettings["social_links"]>;
  return {
    ...data,
    social_links: {
      facebook: typeof rawSocial.facebook === "string" ? rawSocial.facebook : "",
      tiktok: typeof rawSocial.tiktok === "string" ? rawSocial.tiktok : "",
      instagram: typeof rawSocial.instagram === "string" ? rawSocial.instagram : "",
    },
  };
});
