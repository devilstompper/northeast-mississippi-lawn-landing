import { site } from "@/lib/site";

export function ServiceArea() {
  return (
    <section
      id="service-area"
      className="scroll-mt-24 bg-forest py-16 text-white sm:py-20"
      aria-labelledby="area-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold tracking-wide text-lime uppercase">
            Service area
          </p>
          <h2 id="area-heading" className="mt-2 text-3xl font-semibold tracking-tight">
            Proudly serving {site.serviceArea}.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-white/85">
            From neighborhood yards in North Mississippi to properties just
            across the line in Southwest Tennessee, we keep lawns tidy and
            landscapes welcoming. If you are nearby and want a crew that treats
            your lawn like ours, we would like to hear from you.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
            <h3 className="text-lg font-semibold">North Mississippi</h3>
            <p className="mt-2 text-sm leading-6 text-white/80">
              Residential routes, commercial grounds, and landscape projects for
              homes and businesses across the northern part of the state.
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
            <h3 className="text-lg font-semibold">Southwest Tennessee</h3>
            <p className="mt-2 text-sm leading-6 text-white/80">
              The same reliable maintenance and design help for properties in
              the southwest corner of Tennessee.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
