CREATE TABLE public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  scent_notes TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  image_url TEXT NOT NULL,
  price_50ml_pkr INTEGER,
  price_100ml_pkr INTEGER,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT products_positive_prices CHECK (
    (price_50ml_pkr IS NULL OR price_50ml_pkr > 0) AND
    (price_100ml_pkr IS NULL OR price_100ml_pkr > 0)
  )
);
GRANT SELECT ON public.products TO anon, authenticated;
GRANT ALL ON public.products TO service_role;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can view active fragrances"
  ON public.products FOR SELECT TO anon, authenticated
  USING (is_active = TRUE);

CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  city TEXT NOT NULL,
  delivery_address TEXT NOT NULL,
  customer_note TEXT NOT NULL DEFAULT '',
  order_items JSONB NOT NULL,
  subtotal_pkr INTEGER,
  payment_method TEXT NOT NULL DEFAULT 'cash_on_delivery',
  status TEXT NOT NULL DEFAULT 'price_confirmation_required',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT orders_items_are_array CHECK (jsonb_typeof(order_items) = 'array' AND jsonb_array_length(order_items) > 0),
  CONSTRAINT orders_nonnegative_subtotal CHECK (subtotal_pkr IS NULL OR subtotal_pkr >= 0),
  CONSTRAINT orders_cod_only CHECK (payment_method = 'cash_on_delivery'),
  CONSTRAINT orders_valid_status CHECK (status IN ('price_confirmation_required', 'received', 'confirmed', 'fulfilled', 'cancelled'))
);
GRANT INSERT ON public.orders TO anon;
GRANT ALL ON public.orders TO service_role;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can submit valid COD orders"
  ON public.orders FOR INSERT TO anon
  WITH CHECK (
    payment_method = 'cash_on_delivery' AND
    status = 'price_confirmation_required' AND
    length(btrim(customer_name)) BETWEEN 2 AND 120 AND
    length(btrim(phone)) BETWEEN 7 AND 32 AND
    length(btrim(city)) BETWEEN 2 AND 120 AND
    length(btrim(delivery_address)) BETWEEN 5 AND 500 AND
    length(customer_note) <= 1000 AND
    jsonb_typeof(order_items) = 'array' AND
    jsonb_array_length(order_items) > 0 AND
    (subtotal_pkr IS NULL OR subtotal_pkr >= 0)
  );