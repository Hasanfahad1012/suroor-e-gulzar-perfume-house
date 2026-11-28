import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useStorefront } from "@/components/storefront/StorefrontProvider";
import { formatPkr, getCartSubtotal } from "@/lib/storefront";
import { placeFragranceOrder } from "@/lib/storefront.functions";
import { orderInputSchema } from "@/lib/storefront.schema";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout | Suroor-e-Gulzar" },
      { name: "description", content: "Request a Suroor-e-Gulzar cash-on-delivery order. The final price and delivery details are confirmed before dispatch." },
      { property: "og:title", content: "Checkout | Suroor-e-Gulzar" },
      { property: "og:description", content: "Share your delivery details and request your selected fragrances with cash on delivery." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { lines, clearCart } = useStorefront();
  const placeOrder = useServerFn(placeFragranceOrder);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [receipt, setReceipt] = useState<{ orderId: string; priceConfirmed: boolean } | null>(null);
  const subtotal = getCartSubtotal(lines);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");
    const formData = new FormData(event.currentTarget);
    const parsed = orderInputSchema.safeParse({
      customerName: formData.get("customerName"),
      phone: formData.get("phone"),
      city: formData.get("city"),
      deliveryAddress: formData.get("deliveryAddress"),
      customerNote: formData.get("customerNote") ?? "",
      items: lines.map((line) => ({ productId: line.productId, size: line.size, quantity: line.quantity })),
    });

    if (!parsed.success) {
      setFeedback(parsed.error.issues[0]?.message ?? "Please check your details and try again.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await placeOrder({ data: parsed.data });
      setReceipt({ orderId: result.orderId, priceConfirmed: result.priceConfirmed });
      clearCart();
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "We couldn’t place your order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (receipt) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-7 sm:py-28 lg:px-10">
        <div className="max-w-2xl border-l border-primary/40 pl-6 sm:pl-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Order request received</p>
          <h1 className="mt-4 font-serif text-5xl leading-tight">Thank you.</h1>
          <p className="mt-5 text-base leading-7 text-muted-foreground">Your reference is <span className="font-semibold text-foreground">{receipt.orderId.slice(0, 8).toUpperCase()}</span>. We will contact you to confirm your order{receipt.priceConfirmed ? " and delivery details" : ", final price, and delivery details"} before dispatch.</p>
          <p className="mt-4 text-sm text-muted-foreground">Payment is cash on delivery. No online payment was taken.</p>
          <Button asChild className="mt-8"><Link to="/">Continue exploring</Link></Button>
        </div>
      </section>
    );
  }

  if (lines.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-7 sm:py-28 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Checkout</p>
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl">Your bag is waiting.</h1>
        <p className="mt-4 text-muted-foreground">Choose a fragrance before starting your order.</p>
        <Button asChild className="mt-7"><Link to="/">Explore fragrances</Link></Button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-7 sm:py-16 lg:px-10 lg:py-20">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Cash on delivery</p>
        <h1 className="mt-3 font-serif text-5xl">Checkout</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">Send an order request. We will confirm fragrance pricing and delivery details personally before dispatch.</p>
      </div>
      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="customerName">Full name</Label>
              <Input id="customerName" name="customerName" autoComplete="name" required maxLength={100} placeholder="Your name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone number</Label>
              <Input id="phone" name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={20} pattern="[0-9+() -]{7,20}" placeholder="03XX XXXXXXX" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input id="city" name="city" autoComplete="address-level2" required minLength={2} maxLength={100} placeholder="Your city" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="deliveryAddress">Delivery address</Label>
              <Textarea id="deliveryAddress" name="deliveryAddress" autoComplete="street-address" required minLength={8} maxLength={500} placeholder="House, street, area, and any useful directions" className="min-h-28" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="customerNote">Note for the house <span className="font-normal text-muted-foreground">(optional)</span></Label>
              <Textarea id="customerNote" name="customerNote" maxLength={500} placeholder="Anything we should know about your order?" />
            </div>
          </div>
          {feedback && <p className="text-sm text-destructive" role="alert">{feedback}</p>}
          <div className="border-t border-border pt-5">
            <p className="text-sm font-medium">Payment: Cash on delivery</p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">No online payment is taken. We will confirm your final total before dispatch.</p>
          </div>
          <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
            {isSubmitting ? "Sending request…" : "Place order request"}
          </Button>
        </form>

        <aside className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0" aria-label="Order summary">
          <h2 className="font-serif text-3xl">Your selection</h2>
          <div className="mt-5 divide-y divide-border">
            {lines.map((line) => (
              <div key={`${line.productId}-${line.size}`} className="flex gap-4 py-4">
                <img src={line.imageUrl} alt={line.name} className="size-16 shrink-0 object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="font-serif text-xl">{line.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{line.size} · Qty {line.quantity}</p>
                </div>
                <p className="max-w-36 text-right text-xs font-medium">{formatPkr(line.unitPrice === null ? null : line.unitPrice * line.quantity)}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
            <span className="text-sm text-muted-foreground">Subtotal</span>
            <span className="text-sm font-semibold">{formatPkr(subtotal)}</span>
          </div>
          <p className="mt-3 text-xs leading-5 text-muted-foreground">Final amount and delivery details will be confirmed with you before dispatch.</p>
        </aside>
      </div>
    </section>
  );
}