"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import { requireAdminAction } from "@/features/admin/auth";
import { CACHE_TAGS } from "@/features/public/queries";

const slugRegex = /^[a-z0-9-]+$/;

const categorySchema = z.object({
  name: z.string().trim().min(2).max(100),
  slug: z.string().trim().min(2).max(100).regex(slugRegex, "Slug يجب أن يحتوي على حروف إنجليزية صغيرة وأرقام وشرطة فقط"),
  description: z.string().trim().max(400).optional().default(""),
  icon: z.string().trim().max(40).optional().default("wrench"),
  image_url: z.string().trim().url().optional().or(z.literal("")),
  sort_order: z.coerce.number().int().min(0).default(0),
  is_active: z.boolean().default(true),
});

const serviceSchema = z.object({
  category_id: z.string().uuid(),
  name: z.string().trim().min(2).max(120),
  slug: z.string().trim().min(2).max(120).regex(slugRegex, "Slug غير صالح"),
  description: z.string().trim().max(500).optional().default(""),
  icon: z.string().trim().max(40).optional().default("wrench"),
  image_url: z.string().trim().url().optional().or(z.literal("")),
  sort_order: z.coerce.number().int().min(0).default(0),
  is_active: z.boolean().default(true),
  is_featured: z.boolean().default(false),
});

const areaSchema = z.object({
  name: z.string().trim().min(2).max(100),
  sort_order: z.coerce.number().int().min(0).default(0),
  is_active: z.boolean().default(true),
});

const faqSchema = z.object({
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(5).max(1500),
  sort_order: z.coerce.number().int().min(0).default(0),
  is_active: z.boolean().default(true),
});

const optionalHttpUrlSchema = z
  .string()
  .trim()
  .refine(
    (val) => {
      if (val === "") return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    },
    { message: "يجب إدخال رابط صحيح يبدأ بـ https:// أو http://" }
  );

const settingsSchema = z.object({
  project_name: z.string().trim().min(2, "اسم المشروع يجب أن يكون حرفين على الأقل").max(100),
  whatsapp_number: z.string().trim().min(8, "رقم الموبايل غير صحيح").max(20),
  social_links: z.object({
    facebook: optionalHttpUrlSchema,
    tiktok: optionalHttpUrlSchema,
    instagram: optionalHttpUrlSchema,
  }),
});

type CacheTagKey = keyof typeof CACHE_TAGS;

function revalidatePublicTags(tags: CacheTagKey[], includeSitemap = false) {
  for (const tagKey of tags) {
    revalidateTag(CACHE_TAGS[tagKey], { expire: 0 });
  }
  revalidatePath("/");
  if (tags.includes("categories") || tags.includes("services")) {
    revalidatePath("/categories");
    revalidatePath("/categories/[slug]", "page");
  }
  if (
    tags.includes("categories") ||
    tags.includes("services") ||
    tags.includes("areas") ||
    tags.includes("settings")
  ) {
    revalidatePath("/request");
  }
  if (includeSitemap) {
    revalidatePath("/sitemap.xml");
  }
}

function revalidateAdminPaths() {
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/categories");
  revalidatePath("/admin/services");
  revalidatePath("/admin/areas");
  revalidatePath("/admin/faq");
  revalidatePath("/admin/settings");
}

function revalidatePublicAndAdmin(
  tags: CacheTagKey[] = ["categories", "services", "areas", "faqs", "settings"],
  includeSitemap = false
) {
  revalidatePublicTags(tags, includeSitemap);
  revalidateAdminPaths();
}

// Categories
export async function createCategoryAction(formData: FormData) {
  const { supabase } = await requireAdminAction();
  const parsed = categorySchema.parse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    description: formData.get("description") ?? "",
    icon: formData.get("icon") ?? "wrench",
    image_url: formData.get("image_url") ?? "",
    sort_order: formData.get("sort_order") ?? 0,
    is_active: formData.get("is_active") === "on",
  });

  const { error } = await supabase.from("categories").insert({
    name: parsed.name,
    slug: parsed.slug,
    description: parsed.description || null,
    icon: parsed.icon || null,
    image_url: parsed.image_url || null,
    sort_order: parsed.sort_order,
    is_active: parsed.is_active,
  });

  if (error) throw new Error(error.message);
  revalidatePublicAndAdmin(["categories", "services"], true);
}

export async function updateCategoryAction(id: string, formData: FormData) {
  const { supabase } = await requireAdminAction();
  const parsed = categorySchema.parse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    description: formData.get("description") ?? "",
    icon: formData.get("icon") ?? "briefcase",
    image_url: formData.get("image_url") ?? "",
    sort_order: formData.get("sort_order") ?? 0,
    is_active: formData.get("is_active") === "on",
  });

  const { error } = await supabase
    .from("categories")
    .update({
      name: parsed.name,
      slug: parsed.slug,
      description: parsed.description || null,
      icon: parsed.icon || null,
      image_url: parsed.image_url || null,
      sort_order: parsed.sort_order,
      is_active: parsed.is_active,
    })
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePublicAndAdmin(["categories", "services"], true);
}

export async function toggleCategoryActiveAction(id: string, nextState: boolean) {
  const { supabase } = await requireAdminAction();
  const { error } = await supabase
    .from("categories")
    .update({ is_active: nextState })
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePublicAndAdmin(["categories", "services"], true);
}

export async function deleteCategoryAction(id: string) {
  const { supabase } = await requireAdminAction();

  // ON DELETE CASCADE permanently removes all services belonging to this category
  const { error } = await supabase.from("categories").delete().eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePublicAndAdmin(["categories", "services"], true);
}

// Services
export async function createServiceAction(formData: FormData) {
  const { supabase } = await requireAdminAction();
  const parsed = serviceSchema.parse({
    category_id: formData.get("category_id"),
    name: formData.get("name"),
    slug: formData.get("slug"),
    description: formData.get("description") ?? "",
    icon: formData.get("icon") ?? "wrench",
    image_url: formData.get("image_url") ?? "",
    sort_order: formData.get("sort_order") ?? 0,
    is_active: formData.get("is_active") === "on",
    is_featured: formData.get("is_featured") === "on",
  });

  const { error } = await supabase.from("services").insert({
    category_id: parsed.category_id,
    name: parsed.name,
    slug: parsed.slug,
    description: parsed.description || null,
    icon: parsed.icon || null,
    image_url: parsed.image_url || null,
    sort_order: parsed.sort_order,
    is_active: parsed.is_active,
    is_featured: parsed.is_featured,
  });

  if (error) throw new Error(error.message);
  revalidatePublicAndAdmin(["services"], true);
}

export async function updateServiceAction(id: string, formData: FormData) {
  const { supabase } = await requireAdminAction();
  const parsed = serviceSchema.parse({
    category_id: formData.get("category_id"),
    name: formData.get("name"),
    slug: formData.get("slug"),
    description: formData.get("description") ?? "",
    icon: formData.get("icon") ?? "wrench",
    image_url: formData.get("image_url") ?? "",
    sort_order: formData.get("sort_order") ?? 0,
    is_active: formData.get("is_active") === "on",
    is_featured: formData.get("is_featured") === "on",
  });

  const { error } = await supabase
    .from("services")
    .update({
      category_id: parsed.category_id,
      name: parsed.name,
      slug: parsed.slug,
      description: parsed.description || null,
      icon: parsed.icon || null,
      image_url: parsed.image_url || null,
      sort_order: parsed.sort_order,
      is_active: parsed.is_active,
      is_featured: parsed.is_featured,
    })
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePublicAndAdmin(["services"], true);
}

export async function toggleServiceActiveAction(id: string, nextState: boolean) {
  const { supabase } = await requireAdminAction();
  const { error } = await supabase
    .from("services")
    .update({ is_active: nextState })
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePublicAndAdmin(["services"], true);
}

export async function toggleServiceFeaturedAction(
  id: string,
  nextState: boolean,
  sortOrder?: number
) {
  const { supabase } = await requireAdminAction();
  const payload: { is_featured: boolean; sort_order?: number } = {
    is_featured: nextState,
  };
  if (typeof sortOrder === "number") {
    payload.sort_order = sortOrder;
  }

  const { error } = await supabase.from("services").update(payload).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePublicAndAdmin(["services"]);
}

export async function deleteServiceAction(id: string) {
  const { supabase } = await requireAdminAction();
  const { error } = await supabase.from("services").delete().eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePublicAndAdmin(["services"], true);
}

// Areas
export async function createAreaAction(formData: FormData) {
  const { supabase } = await requireAdminAction();
  const parsed = areaSchema.parse({
    name: formData.get("name"),
    sort_order: formData.get("sort_order") ?? 0,
    is_active: formData.get("is_active") === "on",
  });

  const { error } = await supabase.from("areas").insert(parsed);
  if (error) throw new Error(error.message);
  revalidatePublicAndAdmin(["areas"]);
}

export async function updateAreaAction(id: string, formData: FormData) {
  const { supabase } = await requireAdminAction();
  const parsed = areaSchema.parse({
    name: formData.get("name"),
    sort_order: formData.get("sort_order") ?? 0,
    is_active: formData.get("is_active") === "on",
  });

  const { error } = await supabase.from("areas").update(parsed).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePublicAndAdmin(["areas"]);
}

export async function toggleAreaActiveAction(id: string, nextState: boolean) {
  const { supabase } = await requireAdminAction();
  const { error } = await supabase
    .from("areas")
    .update({ is_active: nextState })
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePublicAndAdmin(["areas"]);
}

export async function deleteAreaAction(id: string) {
  const { supabase } = await requireAdminAction();
  const { error } = await supabase.from("areas").delete().eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePublicAndAdmin(["areas"]);
}

// FAQs
export async function createFaqAction(formData: FormData) {
  const { supabase } = await requireAdminAction();
  const parsed = faqSchema.parse({
    question: formData.get("question"),
    answer: formData.get("answer"),
    sort_order: formData.get("sort_order") ?? 0,
    is_active: formData.get("is_active") === "on",
  });

  const { error } = await supabase.from("faqs").insert(parsed);
  if (error) throw new Error(error.message);
  revalidatePublicAndAdmin(["faqs"]);
}

export async function updateFaqAction(id: string, formData: FormData) {
  const { supabase } = await requireAdminAction();
  const parsed = faqSchema.parse({
    question: formData.get("question"),
    answer: formData.get("answer"),
    sort_order: formData.get("sort_order") ?? 0,
    is_active: formData.get("is_active") === "on",
  });

  const { error } = await supabase.from("faqs").update(parsed).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePublicAndAdmin(["faqs"]);
}

export async function toggleFaqActiveAction(id: string, nextState: boolean) {
  const { supabase } = await requireAdminAction();
  const { error } = await supabase
    .from("faqs")
    .update({ is_active: nextState })
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePublicAndAdmin(["faqs"]);
}

export async function deleteFaqAction(id: string) {
  const { supabase } = await requireAdminAction();
  const { error } = await supabase.from("faqs").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePublicAndAdmin(["faqs"]);
}

// Project Settings
export async function updateSettingsAction(formData: FormData) {
  const { supabase } = await requireAdminAction();
  const parsed = settingsSchema.parse({
    project_name: formData.get("project_name"),
    whatsapp_number: formData.get("whatsapp_number"),
    social_links: {
      facebook: formData.get("facebook") ?? "",
      tiktok: formData.get("tiktok") ?? "",
      instagram: formData.get("instagram") ?? "",
    },
  });

  const { error } = await supabase
    .from("project_settings")
    .update(parsed)
    .eq("id", 1);

  if (error) throw new Error(error.message);
  revalidatePublicAndAdmin(["settings"]);
}

export async function signOutAdminAction() {
  const { supabase } = await requireAdminAction();
  await supabase.auth.signOut();
}
