/**
 * The commerce adapter.  Every component reads products and prices through
 * here, never from `products.ts` directly.
 *
 * HANDOVER NOTE -------------------------------------------------------------
 * To move to a real backend, reimplement the four functions below against it.
 * Nothing in `src/app` or `src/components` needs to change.
 *
 * COMMERCE_MODE
 *   "demo"  — nothing is charged, the cart resolves to a WhatsApp / call order.
 *   "live"  — wire `createCheckout()` to Razorpay (COD + prepaid) and flip this.
 * ---------------------------------------------------------------------------
 */
import { products, bundles, type Product, type Variant } from "./products";

export const COMMERCE_MODE: "demo" | "live" = "demo";

/** COD is planned from day one; the UI already reads this flag. */
export const COD_ENABLED = true;

export function getProducts(): Product[] {
  return products;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getBundles() {
  return bundles;
}

export function findVariant(variantId: string): { product: Product; variant: Variant } | undefined {
  for (const product of products) {
    const variant = product.variants.find((v) => v.id === variantId);
    if (variant) return { product, variant };
  }
  return undefined;
}

export function formatINR(amount: number): string {
  return "₹" + amount.toLocaleString("en-IN");
}

export type CheckoutLine = { variantId: string; qty: number };

/**
 * STUB. In demo mode this hands the order to WhatsApp so the founder can take
 * it manually. Replace the body with a Razorpay order creation when going live.
 */
export async function createCheckout(lines: CheckoutLine[]): Promise<{ kind: "whatsapp"; url: string }> {
  const rows = lines
    .map((line) => {
      const hit = findVariant(line.variantId);
      if (!hit) return null;
      return `${line.qty} × ${hit.product.name} (${hit.variant.size}) · ${formatINR(hit.variant.price * line.qty)}`;
    })
    .filter(Boolean)
    .join("\n");

  const text = `Hello Vedic Harvest, I would like to order:\n\n${rows}\n\nPlease confirm availability and delivery.`;
  return { kind: "whatsapp", url: `https://wa.me/919909460531?text=${encodeURIComponent(text)}` };
}
