import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/shipping")({
  head: () => ({
    meta: [
      { title: "Shipping Information | Suroor-e-Gulzar" },
      { name: "description", content: "Learn how Suroor-e-Gulzar confirms delivery availability, charges, and timing for each order." },
      { property: "og:title", content: "Shipping Information | Suroor-e-Gulzar" },
      { property: "og:description", content: "Delivery details are confirmed personally before an order is dispatched." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShippingPage,
});

function ShippingPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-7 sm:py-24 lg:px-10 lg:py-32">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Care & delivery</p>
        <h1 className="mt-4 font-serif text-5xl leading-tight sm:text-6xl">Shipping information</h1>
        <p className="mt-7 text-lg leading-8 text-muted-foreground">Delivery availability, any applicable charges, and expected timing are confirmed with you personally after your order request and before dispatch.</p>
        <div className="mt-10 border-t border-border pt-7">
          <h2 className="font-serif text-2xl">Cash on delivery</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">There is no online payment at checkout. We will confirm your fragrance selection and final amount before your order is sent.</p>
        </div>
      </div>
    </section>
  );
}