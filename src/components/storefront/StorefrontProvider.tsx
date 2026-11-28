import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { getPrice, readCart, type BottleSize, type CartLine, type Fragrance } from "@/lib/storefront";

type StorefrontContextValue = {
  lines: CartLine[];
  cartOpen: boolean;
  searchTerm: string;
  setCartOpen: (open: boolean) => void;
  setSearchTerm: (term: string) => void;
  addItem: (fragrance: Fragrance, size: BottleSize) => void;
  changeQuantity: (productId: string, size: BottleSize, quantity: number) => void;
  removeItem: (productId: string, size: BottleSize) => void;
  clearCart: () => void;
};

const StorefrontContext = createContext<StorefrontContextValue | null>(null);

export function StorefrontProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setLines(readCart(window.localStorage.getItem("suroor-cart-v1")));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem("suroor-cart-v1", JSON.stringify(lines));
  }, [hydrated, lines]);

  const addItem = useCallback((fragrance: Fragrance, size: BottleSize) => {
    setLines((current) => {
      const existing = current.find((line) => line.productId === fragrance.id && line.size === size);
      if (existing) {
        return current.map((line) =>
          line.productId === fragrance.id && line.size === size
            ? { ...line, quantity: Math.min(10, line.quantity + 1) }
            : line,
        );
      }
      return [...current, {
        productId: fragrance.id,
        slug: fragrance.slug,
        name: fragrance.name,
        imageUrl: fragrance.image_url,
        size,
        quantity: 1,
        unitPrice: getPrice(fragrance, size),
      }];
    });
    setCartOpen(true);
  }, []);

  const changeQuantity = useCallback((productId: string, size: BottleSize, quantity: number) => {
    if (quantity < 1) {
      setLines((current) => current.filter((line) => line.productId !== productId || line.size !== size));
      return;
    }
    setLines((current) => current.map((line) =>
      line.productId === productId && line.size === size
        ? { ...line, quantity: Math.min(10, quantity) }
        : line,
    ));
  }, []);

  const removeItem = useCallback((productId: string, size: BottleSize) => {
    setLines((current) => current.filter((line) => line.productId !== productId || line.size !== size));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);
  const value = useMemo(() => ({
    lines,
    cartOpen,
    searchTerm,
    setCartOpen,
    setSearchTerm,
    addItem,
    changeQuantity,
    removeItem,
    clearCart,
  }), [lines, cartOpen, searchTerm, addItem, changeQuantity, removeItem, clearCart]);

  return <StorefrontContext.Provider value={value}>{children}</StorefrontContext.Provider>;
}

export function useStorefront() {
  const context = useContext(StorefrontContext);
  if (!context) throw new Error("Storefront context is missing.");
  return context;
}