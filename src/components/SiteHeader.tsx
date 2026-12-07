import { useState } from "react";

type NavLink = { to: string; label: string };

const CAR_WEEK: NavLink = { to: "/monterey-car-week/", label: "Car Week" };

/**
 * Mounted as an Astro island (client:load) — the mobile menu needs state.
 * `pathname` replaces TanStack Router's activeProps/activeOptions: the page
 * passes its own URL in so the active link still gets the brass treatment.
 *
 * Every link is a plain <a> — content pages are prerendered HTML and navigate
 * with a full request, no client-side routing.
 */
export function SiteHeader({
  pathname = "/",
  seasonal,
  towns = [],
}: {
  pathname?: string;
  /** Holiday-season item that replaces "Car Week" (src/data/season.ts). */
  seasonal?: NavLink;
  /** Town hubs for the "Things to do" dropdown (v7.D), from HUBS at build time. */
  towns?: NavLink[];
}) {
  const [open, setOpen] = useState(false);
  const links: NavLink[] = [
    { to: "/", label: "Events" },
    seasonal ?? CAR_WEEK,
    { to: "/things-to-do/", label: "Things to do" },
    { to: "/traffic/", label: "Traffic" },
  ];

  // "Events" is the site index and would otherwise match every path, so it is
  // exact-match only. /free/ is Car Week content, so it lights up "Car Week".
  const isActive = (to: string) => {
    if (to === "/") return pathname === "/";
    if (to === "/monterey-car-week/") {
      return pathname.startsWith(to) || pathname.startsWith("/free/");
    }
    return pathname.startsWith(to);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3">
        <a href="/" className="group flex items-baseline gap-2.5">
          <span className="font-display text-2xl leading-none tracking-wide text-brass">
            Monterey Bay Events
          </span>
          <span className="hidden text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground lg:block">
            Central Coast
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => {
            const a = (
              <a
                key={l.to}
                href={l.to}
                aria-current={isActive(l.to) ? "page" : undefined}
                className={`text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:text-foreground ${
                  isActive(l.to) ? "text-brass" : "text-muted-foreground"
                }`}
              >
                {l.label}
              </a>
            );
            if (l.to !== "/things-to-do/" || towns.length === 0) return a;
            // v7.D: the town hubs, shown on hover or keyboard focus. Plain links,
            // so every hub is in the prerendered HTML of every page.
            return (
              <div key={l.to} className="group relative">
                {a}
                <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="w-56 border border-border/70 bg-background py-2 shadow-lg">
                    {towns.map((t) => (
                      <li key={t.to}>
                        <a
                          href={t.to}
                          aria-current={pathname === t.to ? "page" : undefined}
                          className={`block px-4 py-1.5 text-sm transition-colors hover:text-brass ${
                            pathname === t.to ? "text-brass" : "text-muted-foreground"
                          }`}
                        >
                          {t.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="rounded border border-border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col border-t border-border/70 px-5 py-2 md:hidden">
          {links.map((l) => [
            <a
              key={l.to}
              href={l.to}
              onClick={() => setOpen(false)}
              aria-current={isActive(l.to) ? "page" : undefined}
              className={`py-2.5 text-sm font-semibold uppercase tracking-[0.16em] ${
                isActive(l.to) ? "text-brass" : "text-muted-foreground"
              }`}
            >
              {l.label}
            </a>,
            l.to === "/things-to-do/" && towns.length > 0 && (
              <div key="towns" className="-mt-1 mb-1 flex flex-wrap gap-x-4 gap-y-1 pl-3">
                {towns.map((t) => (
                  <a key={t.to} href={t.to} onClick={() => setOpen(false)} className="py-1 text-sm text-muted-foreground hover:text-brass">
                    {t.label}
                  </a>
                ))}
              </div>
            ),
          ])}
        </nav>
      )}
    </header>
  );
}

export default SiteHeader;
