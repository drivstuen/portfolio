import NextLink from "next/link";
import { Link as HeroLink } from "@heroui/react";
import { linkVariants } from "@heroui/styles";

type LinkVariant = "default" | "brand" | "muted" | "nav" | "icon";

interface LinkProps {
  href: string;
  children: React.ReactNode;
  variant?: LinkVariant;
  showExternalIcon?: boolean;
  "aria-label"?: string;
}

const variantStyles: Record<LinkVariant, string> = {
  default: "text-sm font-medium underline-offset-4 hover:underline",
  brand: "text-lg font-bold tracking-tight no-underline",
  muted: "text-sm opacity-75 transition-opacity hover:opacity-100",
  nav: "text-sm font-medium opacity-80 transition-opacity hover:opacity-100",
  icon: "inline-flex items-center justify-center rounded-lg p-2 opacity-75 transition-opacity hover:opacity-100",
};

export function Link({
  href,
  children,
  variant = "default",
  showExternalIcon = false,
  "aria-label": ariaLabel,
}: LinkProps) {
  const isHttp = /^https?:\/\//i.test(href);
  const isMailOrTel = /^(mailto:|tel:)/i.test(href);
  const slots = linkVariants();
  const className = slots.base({ className: variantStyles[variant] });

  if (isHttp) {
    return (
      <HeroLink
        aria-label={ariaLabel}
        className={variantStyles[variant]}
        href={href}
        rel="noopener noreferrer"
        target="_blank"
      >
        {children}
        {showExternalIcon && <HeroLink.Icon />}
      </HeroLink>
    );
  }

  if (isMailOrTel) {
    return (
      <HeroLink
        aria-label={ariaLabel}
        className={variantStyles[variant]}
        href={href}
      >
        {children}
      </HeroLink>
    );
  }

  return (
    <NextLink aria-label={ariaLabel} className={className} href={href}>
      {children}
    </NextLink>
  );
}
