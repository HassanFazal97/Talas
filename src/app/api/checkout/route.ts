import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe/client";
import { client } from "@/lib/sanity/client";
import { groq } from "next-sanity";
import type { CartItem } from "@/types/cart";

// Validate that the price IDs coming from the client actually exist in Sanity
async function validateItems(items: CartItem[]) {
  const ids = items.map((i) => i.productId);
  const products = await client.fetch(
    groq`*[_type == "product" && _id in $ids] { _id, stripePriceId, inStock }`,
    { ids }
  );
  const productMap = new Map(products.map((p: { _id: string; stripePriceId: string; inStock: boolean }) => [p._id, p]));

  for (const item of items) {
    const product = productMap.get(item.productId) as { stripePriceId: string; inStock: boolean } | undefined;
    if (!product) throw new Error(`Product ${item.productId} not found`);
    if (!product.inStock) throw new Error(`Product ${item.productId} is out of stock`);
    if (product.stripePriceId !== item.stripePriceId)
      throw new Error(`Price mismatch for product ${item.productId}`);
  }
}

export async function POST(request: Request) {
  try {
    const { items }: { items: CartItem[] } = await request.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    await validateItems(items);

    const lineItems = items.map((item) => ({
      price: item.stripePriceId,
      quantity: item.quantity,
      adjustable_quantity: { enabled: false },
    }));

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: `${siteUrl}/order-confirmed?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cart`,
      metadata: {
        sizes: items.map((i) => `${i.name}:${i.size}`).join(", "),
      },
      shipping_address_collection: {
        allowed_countries: ["US", "CA"],
      },
      billing_address_collection: "required",
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
