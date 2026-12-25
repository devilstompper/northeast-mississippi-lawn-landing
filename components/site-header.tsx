import { Phone } from "lucide-react";

import { BrandLogo } from "@/components/brand-logo";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-silver/70 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <BrandLogo />
          <span className="min-w-0">
            <span className="block text-sm font-semibold tracking-tight text-ink sm:hidden">
              {site.shortName}
            </span>
            <span className="hidden text-sm font-semibold tracking-tight text-ink sm:block sm:text-base">
              {site.name}
            </span>
            <span className="hidden text-xs text-forest sm:block">{site.slogan}</span>
          </span>
        </a>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <a
            href={`tel:${site.phoneTel}`}
            className="hidden items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-forest md:inline-flex"
          >
            <Phone className="size-4 text-forest" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
          <a
            href={`tel:${site.phoneTel}`}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-silver text-forest transition-colors hover:bg-mist md:hidden"
            aria-label={`Call ${site.phoneDisplay}`}
          >
            <Phone className="size-4" aria-hidden="true" />
          </a>
          <a
            href="#quote"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-10 bg-lime px-3 text-ink hover:bg-lime-dark sm:px-4",
            )}
          >
            Get a Free Quote
          </a>
        </div>
      </div>
    </header>
  );
}
