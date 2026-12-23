import Image from "next/image";
import Link from "next/link";

export const LOGO_ASSET_SRC = "/web-app-manifest-512x512.png";

interface LogoProps {
  projectName?: string;
  size?: "sm" | "md" | "lg";
  href?: string;
  hideText?: boolean;
  priority?: boolean;
}

export function Logo({
  projectName = "وفرنالك صنايعي",
  size = "md",
  href = "/",
  hideText = false,
  priority = false,
}: LogoProps) {
  const pxSize = size === "sm" ? 36 : size === "lg" ? 64 : 48;
  const iconDimensions =
    size === "sm"
      ? "h-9 w-9"
      : size === "lg"
        ? "h-16 w-16"
        : "h-12 w-12";
  const textClass =
    size === "sm"
      ? "text-base"
      : size === "lg"
        ? "text-2xl"
        : "text-base sm:text-lg";

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <Image
        src={LOGO_ASSET_SRC}
        alt={projectName}
        width={pxSize}
        height={pxSize}
        sizes={`${pxSize}px`}
        priority={priority}
        className={`${iconDimensions} shrink-0 object-contain`}
      />
      {!hideText ? (
        <span className={`${textClass} font-bold tracking-tight text-text`}>
          {projectName}
        </span>
      ) : null}
    </Link>
  );
}
