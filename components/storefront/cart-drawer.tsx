"use client";

import Link from "next/link";
import Image from "next/image";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCartStore } from "@/features/cart/cart-store";
import { formatPrice, formatUnit } from "@/lib/utils";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, updateQuantity, removeItem, getTotal } = useCartStore();
  const total = getTotal();

  const handleRemove = (id: string) => {
    removeItem(id);
    toast.info("Item removed");
  };

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="flex w-full flex-col sm:max-w-lg bg-cream">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 font-display text-xl text-brand-green-dark">
            <ShoppingBag className="h-5 w-5" />
            Your Cart ({items.length})
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <ShoppingBag className="h-16 w-16 text-muted-dark" />
            <p className="text-lg font-medium text-earth">
              Your cart is empty
            </p>
            <p className="text-sm text-earth-light">
              Browse our fresh produce and add items to your cart.
            </p>
            <button
              onClick={onClose}
              className="mt-2 rounded-full bg-brand-green px-6 py-2.5 text-sm font-medium text-white hover:bg-brand-green-dark"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-1 space-y-4 overflow-y-auto py-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 rounded-xl bg-soft-white p-3 shadow-sm"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-semibold text-brand-green-dark">
                          {item.name}
                        </p>
                        <p className="text-xs text-earth-light">
                          {formatPrice(item.price)} {formatUnit(item.unit)}
                        </p>
                      </div>
                      <button
                        onClick={() => handleRemove(item.id)}
                        className="rounded-lg p-1 text-earth-light hover:bg-red-50 hover:text-red-500"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2 rounded-lg bg-cream p-0.5">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-muted"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-muted"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-brand-green">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="border-t border-muted pt-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-earth-light">Subtotal</span>
                  <span className="font-medium text-earth">
                    {formatPrice(total)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-earth-light">Delivery</span>
                  <span className="font-medium text-brand-green">Free</span>
                </div>
                <div className="flex justify-between border-t border-muted pt-2 text-base">
                  <span className="font-semibold text-brand-green-dark">
                    Total
                  </span>
                  <span className="font-bold text-brand-green">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              <p className="mt-2 text-xs text-earth-light">
                Free delivery within Lenasia only
              </p>

              <div className="mt-4 space-y-2">
                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="flex w-full items-center justify-center rounded-full bg-brand-green py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark"
                >
                  Proceed to Checkout
                </Link>
                <button
                  onClick={onClose}
                  className="w-full rounded-full border-2 border-muted py-3 text-sm font-medium text-earth transition-colors hover:bg-cream"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
