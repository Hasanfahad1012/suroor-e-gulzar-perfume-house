import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useStorefront } from "@/components/storefront/StorefrontProvider";
import { formatPkr, getCartCount, getCartSubtotal } from "@/lib/storefront";

export function CartDrawer() {
  const { lines, cartOpen, setCartOpen, changeQuantity, removeItem } = useStorefront();
  const [promoCode, setPromoCode] = useState("");
  const [promoMessage, setPromoMessage] = useState("");
  const subtotal = getCartSubtotal(lines);

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="flex w-full max-w-[28rem] flex-col overflow-y-auto">
        <SheetHeader className="pr-8 text-left">
          <SheetTitle className="font-serif text-3xl">Your shopping bag</SheetTitle>
          <SheetDescription>{getCartCount(lines)} {getCartCount(lines) === 1 ? "bottle" : "bottles"} selected</SheetDescription>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
            <p className="font-serif text-2xl text-foreground">A little room for something memorable.</p>
            <p className="mt-2 text-sm text-muted-foreground">Your selected fragrances will appear here.</p>
            <Button className="mt-6" onClick={() => setCartOpen(false)}>Explore fragrances</Button>
          </div>
        ) : (
          <>
            <div className="mt-5 divide-y divide-border">
              {lines.map((line) => (
                <div key={`${line.productId}-${line.size}`} className="flex gap-4 py-5">
                  <img src={line.imageUrl} alt={line.name} className="size-20 shrink-0 object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-serif text-xl">{line.name}</h3>
                        <p className="mt-1 text-xs text-muted-foreground">{line.size}</p>
                      </div>
                      <Button type="button" variant="ghost" size="icon" className="size-8 shrink-0" onClick={() => removeItem(line.productId, line.size)} aria-label={`Remove ${line.name} ${line.size}`}>
                        <Trash2 aria-hidden="true" />
                      </Button>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="flex items-center border border-border" aria-label={`${line.name} quantity`}>
                        <Button type="button" variant="ghost" size="icon" className="size-8 rounded-none" aria-label={`Decrease ${line.name} quantity`} onClick={() => changeQuantity(line.productId, line.size, line.quantity - 1)}>
                          <Minus aria-hidden="true" />
                        </Button>
                        <span className="w-8 text-center text-sm tabular-nums" aria-live="polite">{line.quantity}</span>
                        <Button type="button" variant="ghost" size="icon" className="size-8 rounded-none" aria-label={`Increase ${line.name} quantity`} onClick={() => changeQuantity(line.productId, line.size, line.quantity + 1)} disabled={line.quantity >= 10}>
                          <Plus aria-hidden="true" />
                        </Button>
                      </div>
                      <span className="text-right text-sm font-medium">{formatPkr(line.unitPrice === null ? null : line.unitPrice * line.quantity)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto border-t border-border pt-5">
              <form
                className="flex gap-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  setPromoMessage(promoCode.trim() ? "No active promo codes are available right now." : "Enter a promo code first.");
                }}
              >
                <Input value={promoCode} onChange={(event) => { setPromoCode(event.target.value); setPromoMessage(""); }} placeholder="Promo code" aria-label="Promo code" className="min-w-0" />
                <Button type="submit" variant="outline">Apply</Button>
              </form>
              {promoMessage && <p className="mt-2 text-xs text-muted-foreground" role="status">{promoMessage}</p>}
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <span className="text-sm text-muted-foreground">Subtotal</span>
                <span className="text-sm font-semibold">{formatPkr(subtotal)}</span>
              </div>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">Final price and delivery details are confirmed with you before dispatch. No online payment is taken.</p>
              <Button asChild className="mt-5 w-full" size="lg">
                <Link to="/checkout" onClick={() => setCartOpen(false)}>Continue to checkout</Link>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}