import { Building2, Home, Trees } from "lucide-react";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { services } from "@/lib/site";

const icons = {
  residential: Home,
  commercial: Building2,
  landscape: Trees,
} as const;

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-mist py-16 sm:py-20" aria-labelledby="services-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-forest uppercase">
            Services
          </p>
          <h2 id="services-heading" className="mt-2 text-3xl font-semibold tracking-tight text-ink">
            Care for the yard you live with and the property you run.
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((service) => {
            const Icon = icons[service.id];
            return (
              <Card
                key={service.id}
                className="bg-white ring-silver/80 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-lime"
              >
                <CardHeader className="gap-4">
                  <span className="inline-flex size-12 items-center justify-center rounded-xl bg-lime/20 text-forest">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <CardTitle className="text-xl text-ink">{service.title}</CardTitle>
                  <CardDescription className="text-base leading-7 text-ink/75">
                    {service.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
