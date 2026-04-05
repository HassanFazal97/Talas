"use client";

import { motion, AnimatePresence } from "motion/react";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import CartItem from "./CartItem";
import { useRouter } from "next/navigation";

export default function CartDrawer() {
  const { isOpen, closeCart, items, totalPrice } = useCartStore();
  const router = useRouter();

  const handleCheckout = () => {
    closeCart();
    router.push("/cart");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-sm bg-[#0a0a0a] border-l border-[#2a2a2a] flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            <div className="flex items-center justify-between px-6 h-16 border-b border-[#2a2a2a]">
              <p className="text-white text-[11px] tracking-widest uppercase">
                Cart ({items.length})
              </p>
              <button
                onClick={closeCart}
                className="text-[#6b6b6b] hover:text-white text-[11px] tracking-widest uppercase transition-colors"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4">
                  <p className="text-[#6b6b6b] text-xs tracking-widest uppercase">
                    Your cart is empty
                  </p>
                </div>
              ) : (
                <div>
                  {items.map((item) => (
                    <CartItem key={`${item.productId}-${item.size}`} item={item} />
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 py-6 border-t border-[#2a2a2a]">
                <div className="flex justify-between items-center mb-6">
                  <p className="text-[#6b6b6b] text-[10px] tracking-widest uppercase">Subtotal</p>
                  <p className="text-white text-sm tracking-wider">{formatPrice(totalPrice())}</p>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full h-12 bg-white text-black text-[11px] tracking-widest uppercase hover:bg-[#d4d4d4] transition-colors"
                >
                  Checkout
                </button>
                <p className="text-[#6b6b6b] text-[9px] tracking-wider uppercase text-center mt-3">
                  Shipping & taxes calculated at checkout
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
