import { stripe } from "@/lib/stripe/client";
import { notFound } from "next/navigation";
import Link from "next/link";
import Button from "@/components/ui/Button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Confirmed — TALAS",
};

export default async function OrderConfirmedPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;

  if (!session_id) notFound();

  let customerEmail: string | null = null;

  try {
    const session = await stripe.checkout.sessions.retrieve(session_id);
    if (session.payment_status !== "paid") notFound();
    customerEmail = session.customer_details?.email ?? null;
  } catch {
    notFound();
  }

  return (
    <div className="min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-lg mx-auto px-6 text-center">
        <div className="mb-8">
          <div className="w-16 h-px bg-white mx-auto mb-8" />
          <p className="text-[#6b6b6b] text-[10px] tracking-widest uppercase mb-4">
            Order Confirmed
          </p>
          <h1 className="font-display text-4xl md:text-6xl text-white tracking-wider mb-6">
            Thank You
          </h1>
          <p className="text-[#d4d4d4] text-sm leading-relaxed">
            Your order has been placed and is being processed.
            {customerEmail && (
              <>
                {" "}
                A confirmation will be sent to{" "}
                <span className="text-white">{customerEmail}</span>.
              </>
            )}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/shop">
            <Button variant="primary" size="lg">
              Continue Shopping
            </Button>
          </Link>
          <Link href="/booking">
            <Button variant="outline" size="lg">
              Book a Cut
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
