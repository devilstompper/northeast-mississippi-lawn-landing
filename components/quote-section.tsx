import { Phone } from "lucide-react";

import { QuoteForm } from "@/components/quote-form";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function QuoteSection() {
  return (
    <section id="quote" className="scroll-mt-24 bg-mist py-16 sm:py-20" aria-labelledby="quote-heading">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="text-sm font-semibold tracking-wide text-forest uppercase">
            Free quote
          </p>
          <h2 id="quote-heading" className="mt-2 text-3xl font-semibold tracking-tight text-ink">
            Tell us about the property. We will take it from there.
          </h2>
          <p className="mt-4 text-base leading-8 text-ink/80">
            Share a few details and the service you need. Prefer to talk it
            through? Call now and we will help you pick the right visit.
          </p>
          <a
            href={`tel:${site.phoneTel}`}
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-6 h-12 bg-forest px-5 text-base text-white hover:bg-forest/90",
            )}
          >
            <Phone className="size-4" aria-hidden="true" />
            Call Now
          </a>
          <p className="mt-3 text-sm text-ink/70">{site.phoneDisplay}</p>
        </div>

        <div className="rounded-2xl border border-silver/80 bg-white p-5 shadow-sm sm:p-7">
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
