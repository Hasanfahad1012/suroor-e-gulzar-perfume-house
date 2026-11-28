import { useState } from "react";
import { Expand, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useStorefront } from "@/components/storefront/StorefrontProvider";
import { formatPkr, getPrice, type BottleSize, type Fragrance } from "@/lib/storefront";

export function ProductCard({ fragrance }: { fragrance: Fragrance }) {
  const [size, setSize] = useState<BottleSize>("50ml");
  const { addItem } = useStorefront();
  const profile = fragrance.scent_notes.length > 0 ? fragrance.scent_notes.join(" · ") : "Scent profile shared on request";
  const description = fragrance.description.trim() || "An expressive eau de parfum from the Suroor-e-Gulzar collection.";

  return (
    <article className="group min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        <img src={fragrance.image_url} alt={`${fragrance.name} perfume`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" />
        <Dialog>
          <DialogTrigger asChild>
            <Button type="button" variant="secondary" size="icon" className="absolute right-3 top-3 size-10 rounded-full shadow-sm" aria-label={`Quick view ${fragrance.name}`}>
              <Expand aria-hidden="true" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
            <div className="grid gap-6 sm:grid-cols-2 sm:items-center">
              <img src={fragrance.image_url} alt={`${fragrance.name} perfume bottle`} className="aspect-[4/5] w-full object-cover" />
              <div className="py-2 sm:pr-5">
                <DialogHeader className="text-left">
                  <p className="text-xs uppercase tracking-[0.16em] text-primary">The collection</p>
                  <DialogTitle className="font-serif text-4xl">{fragrance.name}</DialogTitle>
                  <DialogDescription className="text-sm leading-6">{description}</DialogDescription>
                </DialogHeader>
                <p className="mt-5 text-xs uppercase tracking-[0.14em] text-muted-foreground">Scent profile</p>
                <p className="mt-2 text-sm leading-6 text-foreground/80">{profile}</p>
                <div className="mt-6 flex gap-2" role="group" aria-label="Choose bottle size">
                  {(["50ml", "100ml"] as const).map((bottleSize) => (
                    <Button key={bottleSize} type="button" variant={size === bottleSize ? "default" : "outline"} className="min-w-20" aria-pressed={size === bottleSize} onClick={() => setSize(bottleSize)}>{bottleSize}</Button>
                  ))}
                </div>
                <p className="mt-4 text-sm font-medium">{formatPkr(getPrice(fragrance, size))}</p>
                <Button type="button" className="mt-5 w-full" onClick={() => addItem(fragrance, size)}>
                  <Plus aria-hidden="true" /> Add to bag
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <div className="pt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h2 className="font-serif text-2xl text-foreground">{fragrance.name}</h2>
          <span className="text-xs font-medium text-muted-foreground">{formatPkr(getPrice(fragrance, size))}</span>
        </div>
        <p className="mt-1 line-clamp-2 min-h-10 text-sm leading-5 text-muted-foreground">{profile}</p>
        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex gap-1" role="group" aria-label={`Choose ${fragrance.name} bottle size`}>
            {(["50ml", "100ml"] as const).map((bottleSize) => (
              <Button key={bottleSize} type="button" variant={size === bottleSize ? "secondary" : "ghost"} size="sm" className="h-8 px-3 text-xs" aria-pressed={size === bottleSize} onClick={() => setSize(bottleSize)}>{bottleSize}</Button>
            ))}
          </div>
          <Button type="button" variant="outline" size="sm" className="shrink-0" onClick={() => addItem(fragrance, size)}>
            <Plus aria-hidden="true" /> <span className="hidden sm:inline">Add</span>
          </Button>
        </div>
      </div>
    </article>
  );
}