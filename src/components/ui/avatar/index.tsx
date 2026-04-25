import { composeClassName, variants } from "@/lib/cn";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import type { VariantProps } from "tailwind-variants";

/* ============ Avatar.Root ============ */
const avatarRootVariants = variants({
  base: [
    "relative block overflow-hidden group/avatar-root bg-muted",
    "after:content-[''] after:absolute after:inset-0 after:rounded-[inherit] after:pointer-events-none",
    "after:ring-1 after:ring-inset after:ring-(--border-color-base)",
  ],
  variants: {
    size: {
      md: "size-5 rounded-md",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

type AvatarRootProps = BaseAvatar.Root.Props & VariantProps<typeof avatarRootVariants>;

const AvatarRoot = ({ className, size = "md", ...props }: AvatarRootProps) => {
  return (
    <BaseAvatar.Root
      data-size={size}
      className={composeClassName(avatarRootVariants({ size }), className)}
      {...props}
    />
  );
};

/* ============ Avatar.Image ============ */
const avatarImageVariants = variants({
  base: "block object-cover object-center size-full",
});

type AvatarImageProps = BaseAvatar.Image.Props & VariantProps<typeof avatarImageVariants>;

const AvatarImage = ({ className, ...props }: AvatarImageProps) => {
  return (
    <BaseAvatar.Image className={composeClassName(avatarImageVariants(), className)} {...props} />
  );
};

/* ============ Avatar.Fallback ============ */
const avatarFallbackVariants = variants({
  base: [
    "size-full flex items-center justify-center text-muted font-medium bg-muted",
    "group-data-[size=md]/avatar-root:text-sm group-data-[size=md]/avatar-root:[&_svg]:size-3",
  ],
});

type AvatarFallbackProps = BaseAvatar.Fallback.Props & VariantProps<typeof avatarFallbackVariants>;

const AvatarFallback = ({ className, ...props }: AvatarFallbackProps) => {
  return (
    <BaseAvatar.Fallback
      className={composeClassName(avatarFallbackVariants(), className)}
      {...props}
    />
  );
};

/* ============ Exports ============ */

export const Avatar = {
  Root: AvatarRoot,
  Image: AvatarImage,
  Fallback: AvatarFallback,
  rootVariants: avatarRootVariants,
  imageVariants: avatarImageVariants,
  fallbackVariants: avatarFallbackVariants,
};

export type { AvatarRootProps, AvatarImageProps, AvatarFallbackProps };
