import { Container } from "@/components/layout/container";
import { NavigationBrand } from "@/components/navigation/navigation-brand";
import { NavigationLink } from "@/components/navigation/navigation-link";
import { ButtonLink } from "@/components/ui/button";
import { HEADER_PRIMARY_CTA, PRIMARY_NAVIGATION } from "@/data/navigation";

/**
 * Pure React Server Component fallback for `<Suspense>` around `<SiteHeader />`
 * under Next.js 16 `cacheComponents: true` (light-only monochromatic theme).
 *
 * Mirrors exact desktop & mobile track geometry (`h-header`, Services chevron slot,
 * wrapped desktop CTA, 2-line Menu placeholder) so dynamic route hydration produces
 * zero horizontal or vertical CLS while exposing all top-level links in static HTML.
 */
export function SiteHeaderStaticFallback() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header
        data-surface="light"
        className="fixed inset-x-0 top-0 z-header h-header border-b border-transparent bg-transparent text-foreground"
      >
        <Container
          size="standard"
          className="flex h-full items-center justify-between gap-4 xl:grid xl:grid-header-3track"
        >
          <div className="flex items-center xl:justify-self-start">
            <NavigationBrand />
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden h-full lg:flex lg:items-center xl:justify-self-center"
          >
            <ul className="flex h-full items-center gap-0.5 xl:gap-1.5">
              {PRIMARY_NAVIGATION.map((item) => (
                <li key={item.id} className="flex h-full items-center">
                  <NavigationLink
                    href={item.href}
                    label={item.label}
                    variant="desktop"
                    className={
                      item.hasDesktopDropdown ? "pr-1 xl:pr-1" : undefined
                    }
                  />
                  {item.hasDesktopDropdown ? (
                    <span
                      aria-hidden="true"
                      className="-ml-0.5 inline-flex min-h-11 min-w-8 items-center justify-start pl-1 pr-2 text-text-secondary"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        className="h-3.5 w-3.5 shrink-0"
                      >
                        <path
                          d="M3.5 6L8 10.5L12.5 6"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="square"
                        />
                      </svg>
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3 xl:justify-self-end">
            {/* Wrapper isolates responsive display from ButtonLink's inline-flex (Tailwind v4 cascade safety) */}
            <div className="hidden lg:block">
              <ButtonLink
                href={HEADER_PRIMARY_CTA.href}
                variant="primary"
                shape="pill"
                size="sm"
                className="whitespace-nowrap"
              >
                {HEADER_PRIMARY_CTA.label}
              </ButtonLink>
            </div>

            <span
              aria-hidden="true"
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2.5 rounded-full border border-border-strong px-4 py-2 font-body text-body-sm font-medium text-foreground lg:hidden"
            >
              <span>Menu</span>
              <span className="flex h-3 w-4 flex-col justify-between">
                <span className="block h-[1.5px] w-full bg-current" />
                <span className="block h-[1.5px] w-full bg-current" />
              </span>
            </span>
          </div>
        </Container>
      </header>
    </>
  );
}
