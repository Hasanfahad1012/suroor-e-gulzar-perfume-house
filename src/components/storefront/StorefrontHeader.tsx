import { Link } from "@tanstack/react-router";
import { Search, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getCartCount } from "@/lib/storefront";
import { useStorefront } from "@/components/storefront/StorefrontProvider";

const navLinkClass = "text-sm text-foreground/75 transition-colors hover:text-primary";

export function StorefrontHeader() {
  const { lines, setCartOpen, searchTerm, setSearchTerm } = useStorefront();
  const count = getCartCount(lines);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex min-h-20 max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-7 lg:px-10">
        <Link to="/" className="group flex shrink-0 flex-col leading-none" aria-label="Suroor-e-Gulzar home">
          <span className="font-serif text-2xl text-foreground">Suroor-e-Gulzar</span>
          <span className="mt-1 text-[0.62rem] uppercase tracking-[0.18em] text-primary">Parfums</span>
        </Link>

        <nav className="order-3 flex w-full items-center justify-center gap-6 border-t border-border/70 pt-3 sm:order-none sm:w-auto sm:border-0 sm:pt-0" aria-label="Main navigation">
          <Link to="/" className={navLinkClass}>Shop</Link>
          <Link to="/story" className={navLinkClass}>Our story</Link>
          <Link to="/contact" className={navLinkClass}>Contact</Link>
        </nav>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:flex-none">
          <label className="relative hidden w-44 md:block lg:w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Find a fragrance"
              aria-label="Search fragrances"
              className="h-9 border-0 bg-secondary pl-9 shadow-none"
            />
          </label>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => setCartOpen(true)}
            aria-label={`Open shopping bag${count ? `, ${count} items` : ""}`}
            title="Shopping bag"
          >
            <ShoppingBag aria-hidden="true" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary text-[0.65rem] font-semibold text-primary-foreground" aria-hidden="true">
                {count > 9 ? "9+" : count}
              </span>
            )}
          </Button>
        </div>
      </div>
      <div className="mx-auto block max-w-7xl px-4 pb-3 sm:px-7 md:hidden">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Find a fragrance"
            aria-label="Search fragrances"
            className="h-9 border-0 bg-secondary pl-9 shadow-none"
          />
        </label>
      </div>
    </header>
  );
}