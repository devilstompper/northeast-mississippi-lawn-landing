import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    // A plain image keeps any logo the owner drops into public/logo.png
    // at the right proportions, whether it is square or wide.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.png"
      alt="Northeast Mississippi Lawn Care Services logo"
      width={61}
      height={56}
      className={cn("h-14 w-auto max-w-[72px] rounded-md object-contain", className)}
    />
  );
}
