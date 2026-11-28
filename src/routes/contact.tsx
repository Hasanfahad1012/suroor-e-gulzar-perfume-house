import { createFileRoute } from "@tanstack/react-router";
import { Instagram, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Suroor-e-Gulzar" },
      { name: "description", content: "Contact Suroor-e-Gulzar for fragrance guidance, order confirmations, and delivery details." },
      { property: "og:title", content: "Contact | Suroor-e-Gulzar" },
      { property: "og:description", content: "Reach the Suroor-e-Gulzar team through Instagram for fragrance and order enquiries." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-7 sm:py-24 lg:px-10 lg:py-32">
      <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Get in touch</p>
          <h1 className="mt-4 font-serif text-5xl leading-tight sm:text-6xl">A note to the house.</h1>
        </div>
        <div className="max-w-2xl border-t border-border pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0">
          <p className="text-lg leading-8 text-muted-foreground">For fragrance guidance, an order update, or to confirm delivery details, reach out to us on Instagram. We will confirm your selected fragrance and final price before dispatch.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="https://www.instagram.com/suroor_e_gulzar" target="_blank" rel="noreferrer"><Instagram aria-hidden="true" /> Instagram</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="https://www.instagram.com/suroor_e_gulzar" target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" /> Ask about a scent</a>
            </Button>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">Instagram: <a className="underline decoration-primary/50 underline-offset-4 hover:text-primary" href="https://www.instagram.com/suroor_e_gulzar" target="_blank" rel="noreferrer">@suroor_e_gulzar</a></p>
        </div>
      </div>
    </section>
  );
}