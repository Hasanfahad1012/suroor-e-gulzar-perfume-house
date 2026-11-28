import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";

export function StorefrontFooter() {
  return (
    <footer className="border-t border-border bg-secondary/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-7 md:grid-cols-[1.4fr_1fr_1fr] lg:px-10 lg:py-16">
        <div>
          <Link to="/" className="font-serif text-3xl text-foreground">Suroor-e-Gulzar</Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
            Fragrance with a point of view. Discover the house collection and find a scent that feels distinctly yours.
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">The house</h2>
          <div className="mt-4 flex flex-col items-start gap-3 text-sm text-foreground/75">
            <Link to="/" className="hover:text-primary">Shop fragrances</Link>
            <Link to="/story" className="hover:text-primary">Our story</Link>
            <Link to="/contact" className="hover:text-primary">Contact</Link>
          </div>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Care & delivery</h2>
          <div className="mt-4 flex flex-col items-start gap-3 text-sm text-foreground/75">
            <Link to="/shipping" className="hover:text-primary">Shipping information</Link>
            <Link to="/returns" className="hover:text-primary">Returns & exchanges</Link>
            <a href="https://www.instagram.com/suroor_e_gulzar" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-primary">
              <Instagram className="size-4" aria-hidden="true" /> Instagram
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-7 lg:px-10">
          <span>© {new Date().getFullYear()} Suroor-e-Gulzar</span>
          <span>Cash on delivery · Total confirmed before dispatch</span>
        </div>
      </div>
    </footer>
  );
}