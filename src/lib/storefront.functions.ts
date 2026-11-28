import { createServerFn } from "@tanstack/react-start";

import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import type { BottleSize, Fragrance } from "@/lib/storefront";
import { orderInputSchema } from "@/lib/storefront.schema";

export const getFragrances = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await supabase
    .from("products")
    .select("id, slug, name, description, image_url, price_50ml_pkr, price_100ml_pkr, scent_notes")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .limit(40);

  if (error) throw new Error("Fragrances are temporarily unavailable.");
  return (data ?? []) as Fragrance[];
});

export const placeFragranceOrder = createServerFn({ method: "POST" })
  .inputValidator((input) => orderInputSchema.parse(input))
  .handler(async ({ data }) => {
    const combined = new Map<string, { productId: string; size: BottleSize; quantity: number }>();
    for (const item of data.items) {
      const key = `${item.productId}:${item.size}`;
      const current = combined.get(key);
      const quantity = (current?.quantity ?? 0) + item.quantity;
      if (quantity > 10) throw new Error("A fragrance size can be ordered up to 10 times.");
      combined.set(key, { productId: item.productId, size: item.size, quantity });
    }

    const lines = [...combined.values()];
    const productIds = [...new Set(lines.map((line) => line.productId))];
    const { data: fragrances, error: fragranceError } = await supabase
      .from("products")
      .select("id, slug, name, image_url, price_50ml_pkr, price_100ml_pkr")
      .in("id", productIds)
      .eq("is_active", true);

    if (fragranceError || !fragrances || fragrances.length !== productIds.length) {
      throw new Error("One or more selected fragrances are no longer available.");
    }

    const fragranceById = new Map(fragrances.map((fragrance) => [fragrance.id, fragrance]));
    let subtotal = 0;
    let allPricesConfirmed = true;
    const orderItems: Json[] = lines.map((line) => {
      const fragrance = fragranceById.get(line.productId);
      if (!fragrance) throw new Error("One or more selected fragrances are no longer available.");
      const unitPrice = line.size === "50ml" ? fragrance.price_50ml_pkr : fragrance.price_100ml_pkr;
      if (unitPrice === null) allPricesConfirmed = false;
      else subtotal += unitPrice * line.quantity;

      return {
        product_id: fragrance.id,
        slug: fragrance.slug,
        name: fragrance.name,
        size: line.size,
        quantity: line.quantity,
        unit_price_pkr: unitPrice,
      };
    });

    const orderId = crypto.randomUUID();
    const { error: orderError } = await supabase.from("orders").insert({
      id: orderId,
      customer_name: data.customerName,
      phone: data.phone,
      city: data.city,
      delivery_address: data.deliveryAddress,
      customer_note: data.customerNote ?? "",
      order_items: orderItems,
      subtotal_pkr: allPricesConfirmed ? subtotal : null,
      payment_method: "cash_on_delivery",
      status: allPricesConfirmed ? "received" : "price_confirmation_required",
    });

    if (orderError) throw new Error("We couldn’t place your order. Please try again.");
    return { orderId, priceConfirmed: allPricesConfirmed, subtotalPkr: allPricesConfirmed ? subtotal : null };
  });