import {
  Avatar as HeroAvatar,
  AvatarFallback,
  AvatarImage,
} from "@heroui/react";

interface Props {
  src: string;
  alt: string;
  fallback: string;
}

export function Avatar({ alt, fallback, src }: Props) {
  return (
    <HeroAvatar>
      <AvatarImage alt={alt} src={src} />

      <AvatarFallback>{fallback}</AvatarFallback>
    </HeroAvatar>
  );
}
