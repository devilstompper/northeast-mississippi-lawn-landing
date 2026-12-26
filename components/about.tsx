import { site } from "@/lib/site";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-white py-16 sm:py-20" aria-labelledby="about-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-wide text-forest uppercase">
            About us
          </p>
          <h2 id="about-heading" className="mt-2 text-3xl font-semibold tracking-tight text-ink">
            Local crews. Careful work. A lawn you can count on.
          </h2>
        </div>
        <div className="mt-6 max-w-3xl space-y-4 text-base leading-8 text-ink/80">
          <p>
            {site.name} has been serving our local communities across North Mississippi and Southwest Tennessee since 2018. We know the seasons, the soils, and the neighborhoods we serve, and we show up ready to do the job right.
          </p>
          <p>
            Quality and reliability come first. Whether we are mowing a family yard or keeping a commercial property neat, we treat every visit with the same standard we would want at our own homes.
          </p>
          <p>
            Our approach is personal and customer-first. You get straight answers, a clear plan, and a team that remembers “{site.slogan}.”
          </p>
        </div>
      </div>
    </section>
  );
}
