export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  image_url: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  image_url: string | null;
  is_active: boolean;
  is_featured: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Area {
  id: string;
  name: string;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface SocialLinks {
  facebook: string;
  tiktok: string;
  instagram: string;
}

export interface ProjectSettings {
  id: number;
  project_name: string;
  whatsapp_number: string;
  social_links: SocialLinks;
  updated_at: string;
}

export type AnalyticsEventType = "visit" | "whatsapp_click";

export interface AnalyticsVisitor {
  id: string;
  visitor_token: string;
  first_seen_at: string;
  last_seen_at: string;
  visit_count: number;
}

export interface AnalyticsEvent {
  id: string;
  visitor_id: string;
  event_type: AnalyticsEventType;
  created_at: string;
}

export type PublicCategory = Pick<
  Category,
  "id" | "name" | "slug" | "description" | "icon" | "image_url" | "sort_order"
>;

export type PublicService = Pick<
  Service,
  "id" | "category_id" | "name" | "slug" | "description" | "icon" | "image_url" | "is_featured" | "sort_order"
>;

export type PublicArea = Pick<Area, "id" | "name" | "sort_order">;

export type PublicFaq = Pick<Faq, "id" | "question" | "answer" | "sort_order">;
