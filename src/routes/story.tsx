import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/story")({
  head: () => ({
    meta: [
      { title: "Our Story | Suroor-e-Gulzar" },
      { name: "description", content: "Meet the point of view behind Suroor-e-Gulzar and its considered perfume collection." },
      { property: "og:title", content: "Our Story | Suroor-e-Gulzar" },
      { property: "og:description", content: "A house shaped around fragrance, presence, and personal expression." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StoryPage,
});

function StoryPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-7 sm:py-24 lg:px-10 lg:py-32">
      <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Our story</p>
          <h1 className="mt-4 max-w-lg font-serif text-5xl leading-tight sm:text-6xl">Scent as a signature.</h1>
        </div>
        <div className="max-w-2xl border-l border-primary/40 pl-6 sm:pl-10">
          <p className="font-serif text-2xl leading-relaxed text-foreground sm:text-3xl">A perfume is more than a note in the air. It is a quiet expression of who you are, and what you leave behind.</p>
          <p className="mt-7 text-base leading-8 text-muted-foreground">Suroor-e-Gulzar is a perfume house for people who choose with intention. The collection brings together distinctive names and individual character, inviting you to discover a fragrance that feels entirely your own.</p>
          <p className="mt-5 text-base leading-8 text-muted-foreground">Every selection begins with curiosity. Explore the collection, choose a bottle size, and get in touch if you would like guidance on finding your next signature scent.</p>
        </div>
      </div>
    </section>
  );
}