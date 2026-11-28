import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";

import heroImage from "@/assets/hero-collection.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/storefront/ProductCard";
import { useStorefront } from "@/components/storefront/StorefrontProvider";
import { getFragrances } from "@/lib/storefront.functions";

const fragrancesQuery = queryOptions({
  queryKey: ["storefront", "fragrances"],
  queryFn: () => getFragrances(),
});

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(fragrancesQuery),
  head: () => ({
    meta: [
      { title: "Suroor-e-Gulzar | Artisanal Perfumes" },
      { name: "description", content: "Explore the Suroor-e-Gulzar perfume collection. Choose your bottle and request a cash-on-delivery order with final pricing confirmed personally." },
      { property: "og:title", content: "Suroor-e-Gulzar | Artisanal Perfumes" },
      { property: "og:description", content: "A considered collection of perfumes, selected by bottle size and confirmed personally before dispatch." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  errorComponent: ({ error }) => <div role="alert" className="mx-auto max-w-7xl px-4 py-20 text-center text-muted-foreground">{error instanceof Error ? error.message : "The fragrance collection could not be loaded."}</div>,
  notFoundComponent: () => <div className="mx-auto max-w-7xl px-4 py-20 text-center">No fragrances found.</div>,
  component: HomePage,
});

function HomePage() {
  const { data: fragrances } = useSuspenseQuery(fragrancesQuery);
  const { searchTerm } = useStorefront();
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const visibleFragrances = fragrances.filter((fragrance) =>
    `${fragrance.name} ${fragrance.scent_notes.join(" ")}`.toLowerCase().includes(normalizedSearch),
  );

  return (
    <>
      <section className="relative isolate flex min-h-[29rem] items-end overflow-hidden sm:min-h-[34rem] lg:min-h-[38rem]">
        <img src={heroImage.url} alt="Suroor-e-Gulzar perfume collection" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-foreground/35" />
        <div className="mx-auto w-full max-w-7xl px-5 pb-12 pt-16 sm:px-8 sm:pb-16 lg:px-10 lg:pb-20">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-background/85">The fragrance collection</p>
          <h1 className="max-w-3xl font-serif text-5xl leading-[0.98] text-background sm:text-6xl lg:text-7xl">Suroor-e-Gulzar</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-background/90 sm:text-lg">A fragrance, remembered.</p>
          <Button asChild size="lg" variant="secondary" className="mt-8">
            <a href="#collection">Explore fragrances <ArrowDown aria-hidden="true" /></a>
          </Button>
        </div>
      </section>

      <section id="collection" className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-7 sm:py-20 lg:px-10 lg:py-24">
          <div className="mb-9 flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">The house collection</p>
              <h2 className="mt-2 font-serif text-4xl text-foreground sm:text-5xl">Find your signature</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground">Select a bottle size. Final pricing is confirmed personally before your order is dispatched.</p>
          </div>
          {visibleFragrances.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 md:grid-cols-3 lg:gap-x-8">
              {visibleFragrances.map((fragrance) => <ProductCard key={fragrance.id} fragrance={fragrance} />)}
            </div>
          ) : (
            <div className="py-16 text-center">
              <p className="font-serif text-2xl">No fragrance matched “{searchTerm}”.</p>
              <Button variant="link" onClick={() => useStorefront}>Clear search</Button>
            </div>
          )}
          <div className="mt-16 border-t border-border pt-7 text-center">
            <Link to="/story" className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary">Discover the house <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}