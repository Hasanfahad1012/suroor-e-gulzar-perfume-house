import { describe, expect, it } from "vitest";

import { getCartCount, getCartSubtotal, readCart, type CartLine } from "@/lib/storefront";

const pendingLine: CartLine = {
  productId: "fragrance-1",
  slug: "siyah",
  name: "Siyah",
  imageUrl: "/siyah.jpg",
  size: "50ml",
  quantity: 2,
  unitPrice: null,
};

describe("storefront cart helpers", () => {
  it("counts each bottle in the cart", () => {
    expect(getCartCount([pendingLine, { ...pendingLine, size: "100ml", quantity: 1 }])).toBe(3);
  });

  it("keeps the subtotal pending when the catalog has no confirmed prices", () => {
    expect(getCartSubtotal([pendingLine])).toBeNull();
  });

  it("ignores malformed or unsafe saved cart lines", () => {
    const restored = readCart(JSON.stringify([pendingLine, { ...pendingLine, quantity: 99 }]));
    expect(restored).toHaveLength(1);
    expect(restored[0]?.quantity).toBe(2);
  });
});