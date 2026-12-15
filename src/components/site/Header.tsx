import { Link, useLocation } from "react-router-dom";
import { identity } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { SECTIONS, type SectionId } from "./sections";

const NAV_IDS: SectionId[] = ["experience", "projects", "writing", "stack", "education", "now"];

export const Header = () => {
  const { pathname } = useLocation();
  const navItems = NAV_IDS.flatMap((id) => {
    const section = SECTIONS.find((s) => s.id === id);
    return section ? [section] : [];
  });

  return (
    <header className="pointer-events-none sticky top-0 z-40 pt-4">
      <div className="page-wrap">
        <div className="glass-bar pointer-events-auto flex h-12 items-center justify-between gap-4 rounded-full px-3 sm:px-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-[0.9375rem] font-medium tracking-[-0.015em] text-ink"
          >
            <img
              src={identity.headshot.img.src}
              srcSet={identity.headshot.sources.webp}
              sizes="26px"
              width={identity.headshot.img.w}
              height={identity.headshot.img.h}
              alt=""
              decoding="async"
              className="h-[26px] w-[26px] rounded-full object-cover object-[50%_28%]"
            />
            <span>{identity.name}</span>
          </Link>

          <nav aria-label="Sections" className="hidden items-center gap-5 md:flex lg:gap-7">
            {navItems.map((section) => {
              const path = `/${section.id}`;
              const active = pathname === path;
              return (
                <Link
                  key={section.id}
                  to={path}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "text-[0.9375rem] transition-colors",
                    // The active pill overhangs into the gap, so moving it between links never shifts the bar.
                    active
                      ? "-mx-3.5 rounded-full bg-[hsl(var(--glass-strong))] px-3.5 py-1.5 font-medium text-ink shadow-[inset_0_0_0_1px_hsl(var(--glass-border))]"
                      : "text-ink-3 hover:text-ink",
                  )}
                >
                  {section.nav}
                </Link>
              );
            })}
          </nav>

          <Link
            to="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-[0.875rem] font-medium transition-colors",
              pathname === "/contact"
                ? "bg-accent text-accent-foreground"
                : "text-ink-2 hover:bg-surface-2 hover:text-ink",
            )}
          >
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
};
