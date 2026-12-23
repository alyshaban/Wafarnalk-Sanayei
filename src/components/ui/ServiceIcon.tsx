import {
  BrickWall,
  Briefcase,
  DoorOpen,
  Droplets,
  Flame,
  Hammer,
  KeyRound,
  Lightbulb,
  Paintbrush,
  Plug,
  Settings,
  ShieldCheck,
  ShowerHead,
  Snowflake,
  Sparkles,
  Truck,
  Tv,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";

export const TRADE_ICONS = [
  { key: "briefcase", label: "عام (تصنيف)" },
  { key: "wrench", label: "صيانة عامة" },
  { key: "zap", label: "كهرباء" },
  { key: "plug", label: "توصيلات وبرايز" },
  { key: "lightbulb", label: "إضاءة" },
  { key: "droplets", label: "سباكة ومياه" },
  { key: "shower-head", label: "أدوات صحية" },
  { key: "wind", label: "تكييف" },
  { key: "snowflake", label: "تبريد وثلاجات" },
  { key: "flame", label: "سخانات وغاز" },
  { key: "hammer", label: "نجارة" },
  { key: "door-open", label: "أبواب وشبابيك" },
  { key: "key-round", label: "أقفال وكوالين" },
  { key: "paintbrush", label: "دهانات ونقاشة" },
  { key: "brick-wall", label: "محارة وسيراميك" },
  { key: "sparkles", label: "تنظيف" },
  { key: "tv", label: "أجهزة منزلية" },
  { key: "shield-check", label: "كاميرات وأمن" },
  { key: "truck", label: "نقل وأثاث" },
  { key: "settings", label: "إصلاحات تقنية" },
] as const;

interface ServiceIconProps {
  name: string | null | undefined;
  className?: string;
}

export function ServiceIcon({ name, className = "h-6 w-6" }: ServiceIconProps) {
  switch (name) {
    case "briefcase":
      return <Briefcase className={className} aria-hidden="true" />;
    case "zap":
      return <Zap className={className} aria-hidden="true" />;
    case "plug":
      return <Plug className={className} aria-hidden="true" />;
    case "lightbulb":
      return <Lightbulb className={className} aria-hidden="true" />;
    case "droplets":
      return <Droplets className={className} aria-hidden="true" />;
    case "shower-head":
      return <ShowerHead className={className} aria-hidden="true" />;
    case "wind":
      return <Wind className={className} aria-hidden="true" />;
    case "snowflake":
      return <Snowflake className={className} aria-hidden="true" />;
    case "flame":
      return <Flame className={className} aria-hidden="true" />;
    case "hammer":
      return <Hammer className={className} aria-hidden="true" />;
    case "door-open":
      return <DoorOpen className={className} aria-hidden="true" />;
    case "key-round":
      return <KeyRound className={className} aria-hidden="true" />;
    case "paintbrush":
      return <Paintbrush className={className} aria-hidden="true" />;
    case "brick-wall":
      return <BrickWall className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "tv":
      return <Tv className={className} aria-hidden="true" />;
    case "shield-check":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "truck":
      return <Truck className={className} aria-hidden="true" />;
    case "settings":
      return <Settings className={className} aria-hidden="true" />;
    default:
      return <Wrench className={className} aria-hidden="true" />;
  }
}
