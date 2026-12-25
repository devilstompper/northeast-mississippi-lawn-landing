import { BadgeCheck, Clock3, MapPinned, Sparkles } from "lucide-react";

const reasons = [
  {
    title: "Licensed & insured",
    description:
      "You get a professional crew and the peace of mind that the work is covered.",
    icon: BadgeCheck,
  },
  {
    title: "Reliable service",
    description:
      "We keep the schedule we set, communicate clearly, and finish what we start.",
    icon: Clock3,
  },
  {
    title: "Quality workmanship",
    description:
      "Clean cuts, tidy edges, and attention to the details that make a property look cared for.",
    icon: Sparkles,
  },
  {
    title: "Local expertise",
    description:
      "We work across North Mississippi and Southwest Tennessee and know what these lawns need.",
    icon: MapPinned,
  },
] as const;

export function WhyChoose() {
  return (
    <section id="why-us" className="scroll-mt-24 bg-white py-16 sm:py-20" aria-labelledby="why-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-forest uppercase">
            Why choose us
          </p>
          <h2 id="why-heading" className="mt-2 text-3xl font-semibold tracking-tight text-ink">
            A local team you can trust with the property.
          </h2>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <li
                key={reason.title}
                className="flex gap-4 rounded-2xl border border-silver/80 bg-mist/60 p-5 transition duration-300 hover:border-lime hover:bg-white"
              >
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-forest text-lime">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">{reason.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-ink/75">{reason.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
