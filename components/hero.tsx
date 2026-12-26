Here is the current `components/hero.tsx`:

```1:88:components/hero.tsx
import { Phone } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0a0a0a] text-white"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-[center_right] bg-no-repeat"
        aria-hidden="true"
        style={{ backgroundImage: "url(/hero-lawn.jpg)" }}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/85 to-[#0a0a0a]/35"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[#0a0a0a]/45 lg:bg-transparent"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="mb-4 inline-flex rounded-full border border-lime/40 bg-white/5 px-3 py-1 text-sm font-medium text-lime">
            {site.slogan}
          </p>
          <h1
            id="hero-heading"
            className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Lawn care that treats your property like our own.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">
            Residential and commercial lawn maintenance, plus landscape design,
            across {site.serviceArea}.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#quote"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 bg-lime px-6 text-base text-ink hover:bg-lime-dark",
              )}
            >
              Get a Free Quote
            </a>
            <a
              href={`tel:${site.phoneTel}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 border-lime bg-transparent px-6 text-base text-lime hover:bg-lime/10 hover:text-lime",
              )}
            >
              <Phone className="size-4" aria-hidden="true" />
              Call Now
            </a>
          </div>
        </div>

        <aside className="rounded-2xl border border-lime/30 bg-black/70 p-6 shadow-lg backdrop-blur-sm">
          <p className="text-sm font-medium tracking-wide text-lime uppercase">
            Serving locally
          </p>
          <p className="mt-3 text-2xl font-semibold">{site.serviceArea}</p>
          <ul className="mt-6 space-y-3 text-sm text-white/85">
            <li className="flex gap-2">
              <span className="mt-1.5 size-2 shrink-0 rounded-full bg-lime" />
              Weekly and seasonal lawn maintenance
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 size-2 shrink-0 rounded-full bg-lime" />
              Homes, businesses, and rental properties
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 size-2 shrink-0 rounded-full bg-lime" />
              Free quotes with a clear next step
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
```
