"use client";

import { useEffect, useState } from "react";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import CartItem from "@/components/cart/CartItem";
import Button from "@/components/ui/Button";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { items, totalPrice } = useCartStore();
  const router = useRouter();

  useEffect(() => setMounted(true), []);

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (data.url) {
        router.push(data.url);
      } else {
        alert("Could not create checkout session. Please try again.");
      }
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <ScrollReveal className="mb-12">
          <h1 className="font-display text-5xl md:text-6xl text-white tracking-wider">Cart</h1>
        </ScrollReveal>

        {items.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-[#6b6b6b] text-xs tracking-widest uppercase mb-8">
              Your cart is empty
            </p>
            <Link href="/shop">
              <Button variant="outline">Continue Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              {items.map((item) => (
                <CartItem key={`${item.productId}-${item.size}`} item={item} />
              ))}
            </div>
            <div className="lg:col-span-1">
              <div className="bg-[#141414] border border-[#2a2a2a] p-6 sticky top-24">
                <p className="text-[#6b6b6b] text-[10px] tracking-widest uppercase mb-6">
                  Order Summary
                </p>
                <div className="flex justify-between items-center border-b border-[#2a2a2a] pb-4 mb-4">
                  <span className="text-[#d4d4d4] text-xs tracking-widest uppercase">Subtotal</span>
                  <span className="text-white text-sm tracking-wider">{formatPrice(totalPrice())}</span>
                </div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[#d4d4d4] text-xs tracking-widest uppercase">Shipping</span>
                  <span className="text-[#6b6b6b] text-xs tracking-widest uppercase">At checkout</span>
                </div>
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={handleCheckout}
                  disabled={loading}
                >
                  {loading ? "Processing..." : "Proceed to Checkout"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
