import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/returns")({
  head: () => ({
    meta: [
      { title: "Returns & Exchanges | Suroor-e-Gulzar" },
      { name: "description", content: "Read the current returns and exchange guidance for Suroor-e-Gulzar perfume orders." },
      { property: "og:title", content: "Returns & Exchanges | Suroor-e-Gulzar" },
      { property: "og:description", content: "Contact the Suroor-e-Gulzar team to confirm return or exchange options for your order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReturnsPage,
});

function ReturnsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-7 sm:py-24 lg:px-10 lg:py-32">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Care & delivery</p>
        <h1 className="mt-4 font-serif text-5xl leading-tight sm:text-6xl">Returns & exchanges</h1>
        <p className="mt-7 text-lg leading-8 text-muted-foreground">Specific return eligibility and timelines have not yet been provided. Please contact the house with your order details before sending an item back, and we will confirm the available options.</p>
        <a className="mt-6 inline-flex text-sm font-medium text-primary underline decoration-primary/40 underline-offset-4" href="https://www.instagram.com/suroor_e_gulzar" target="_blank" rel="noreferrer">Contact Suroor-e-Gulzar on Instagram</a>
      </div>
    </section>
  );
}