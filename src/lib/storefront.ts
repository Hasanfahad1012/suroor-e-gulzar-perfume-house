export type BottleSize = "50ml" | "100ml";

export type Fragrance = {
  id: string;
  slug: string;
  name: string;
  description: string;
  image_url: string;
  price_50ml_pkr: number | null;
  price_100ml_pkr: number | null;
  scent_notes: string[];
};

export type CartLine = {
  productId: string;
  slug: string;
  name: string;
  imageUrl: string;
  size: BottleSize;
  quantity: number;
  unitPrice: number | null;
};

export function getPrice(fragrance: Fragrance, size: BottleSize): number | null {
  return size === "50ml" ? fragrance.price_50ml_pkr : fragrance.price_100ml_pkr;
}

export function getCartCount(lines: CartLine[]): number {
  return lines.reduce((total, line) => total + line.quantity, 0);
}

export function getCartSubtotal(lines: CartLine[]): number | null {
  if (lines.length === 0 || lines.some((line) => line.unitPrice === null)) return null;
  return lines.reduce((total, line) => total + (line.unitPrice ?? 0) * line.quantity, 0);
}

export function formatPkr(amount: number | null): string {
  if (amount === null) return "Price on confirmation";
  return `PKR ${new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 }).format(amount)}`;
}

export function readCart(value: string | null): CartLine[] {
  if (!value) return [];

  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((entry): CartLine[] => {
      if (entry === null || typeof entry !== "object") return [];
      const line = entry as Record<string, unknown>;
      if (
        typeof line.productId !== "string" ||
        typeof line.slug !== "string" ||
        typeof line.name !== "string" ||
        typeof line.imageUrl !== "string" ||
        (line.size !== "50ml" && line.size !== "100ml") ||
        typeof line.quantity !== "number" ||
        !Number.isInteger(line.quantity) ||
        line.quantity < 1 ||
        line.quantity > 10 ||
        (line.unitPrice !== null && typeof line.unitPrice !== "number")
      ) {
        return [];
      }

      return [{
        productId: line.productId,
        slug: line.slug,
        name: line.name,
        imageUrl: line.imageUrl,
        size: line.size,
        quantity: line.quantity,
        unitPrice: line.unitPrice,
      }];
    });
  } catch {
    return [];
  }
}