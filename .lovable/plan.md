# Suroor-e-Gulzar Custom Shop

## Build
- Create a bespoke luxury perfume storefront with separate Shop, Our Story, Contact, Checkout, and shipping/returns pages.
- Use brand imagery from the public Instagram profile; no image uploads were attached.
- Add fragrance cards, 50 ml/100 ml choices, quick view, search, live cart drawer, quantity controls, subtotal, and a promo-code field.
- Save orders in Lovable Cloud and use cash on delivery for the initial checkout. Keep online payment setup paused unless the owner approves a gateway; do not connect Shopify or invent prices, active discounts, or shipping terms.

## Technical details
- Keep the first screen at `/`, use TanStack Start routes with page-specific metadata, and use the existing design-system components and semantic tokens.
- Store catalog/order data in Lovable Cloud with explicit grants and row policies; keep checkout processing server-side where required.
- Add focused tests for cart quantities and totals using the owner-provided catalog values.
- Verify the customer order flow and desktop/mobile layouts before completion.

## Waiting on the owner
- Exact fragrance names and 50 ml/100 ml prices.
- Online payment gateway approval, if the owner later wants card payments.