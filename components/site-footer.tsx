import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold">{site.name}</p>
          <p className="mt-2 text-sm text-lime">{site.slogan}</p>
        </div>
        <div className="text-sm leading-7 text-white/80">
          <p>
            <a className="transition-colors hover:text-lime" href={`tel:${site.phoneTel}`}>
              {site.phoneDisplay}
            </a>
          </p>
          <p>
            <a className="transition-colors hover:text-lime" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
        </div>
        <div className="text-sm leading-7 text-white/80">
          <p>{site.serviceArea}</p>
          <p className="mt-4 text-white/60">
            © 2026 {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
