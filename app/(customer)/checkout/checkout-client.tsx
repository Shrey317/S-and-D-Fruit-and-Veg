"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/features/cart/cart-store";
import { createOrderAction } from "@/server/actions/orders";
import { formatPrice, formatUnit } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import {
  Loader2,
  CheckCircle,
  Truck,
  Store,
  CreditCard,
  ShoppingBag,
  AlertTriangle,
} from "lucide-react";
import Image from "next/image";

interface CheckoutClientProps {
  addresses: {
    id: string;
    label: string;
    street: string;
    suburb: string;
    city: string;
    postalCode: string;
    isDefault: boolean;
  }[];
  userName: string;
}

export function CheckoutClient({ addresses, userName }: CheckoutClientProps) {
  const router = useRouter();
  const { items, getTotal, clearCart } = useCartStore();
  const [step, setStep] = useState(1);
  const [fulfillmentType, setFulfillmentType] = useState<"PICKUP" | "DELIVERY">("PICKUP");
  const [selectedAddressId, setSelectedAddressId] = useState(
    addresses.find((a) => a.isDefault)?.id || addresses[0]?.id || ""
  );
  const [notes, setNotes] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // Payment form state
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const total = getTotal();

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const formatExpiry = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };

  const handlePlaceOrder = async () => {
    if (!cardName || !cardNumber || !expiry || !cvv) {
      toast.error("Please fill in all payment fields.");
      return;
    }
    setIsProcessing(true);
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const result = await createOrderAction({
      fulfillmentType,
      addressId: fulfillmentType === "DELIVERY" ? selectedAddressId : undefined,
      notes: notes || undefined,
      items,
    });

    if (result.error) {
      toast.error(result.error);
      setIsProcessing(false);
      return;
    }

    clearCart();
    toast.success("Order placed! Check your email for confirmation.");
    router.push(`/checkout/success?orderId=${result.orderId}`);
  };

  if (items.length === 0 && step < 3) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <ShoppingBag className="mx-auto h-16 w-16 text-muted-dark" />
        <h2 className="mt-4 font-display text-2xl font-bold text-brand-green-dark">
          Your cart is empty
        </h2>
        <p className="mt-2 text-earth-light">Add items to your cart before checking out.</p>
        <button
          onClick={() => router.push("/products")}
          className="mt-6 rounded-full bg-brand-green px-6 py-2.5 text-sm font-medium text-white hover:bg-brand-green-dark"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="font-display text-3xl font-bold text-brand-green-dark">Checkout</h1>

      {/* Step Indicator */}
      <div className="mt-6 flex items-center gap-4">
        {[
          { num: 1, label: "Fulfilment" },
          { num: 2, label: "Review" },
          { num: 3, label: "Payment" },
        ].map((s) => (
          <div key={s.num} className="flex items-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                step >= s.num
                  ? "bg-brand-green text-white"
                  : "bg-muted text-earth-light"
              }`}
            >
              {step > s.num ? <CheckCircle className="h-4 w-4" /> : s.num}
            </div>
            <span className={`hidden text-sm font-medium sm:block ${step >= s.num ? "text-brand-green-dark" : "text-earth-light"}`}>
              {s.label}
            </span>
            {s.num < 3 && <div className="hidden h-px w-8 bg-muted sm:block" />}
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl bg-soft-white p-6 shadow-sm">
        {/* Step 1: Fulfilment */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="font-display text-xl font-bold text-brand-green-dark">
              How would you like to receive your order?
            </h2>

            <RadioGroup
              value={fulfillmentType}
              onValueChange={(v) => v && setFulfillmentType(v as "PICKUP" | "DELIVERY")}
              className="space-y-3"
            >
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border-2 border-muted p-4 transition-all data-[state=checked]:border-brand-green has-[[data-state=checked]]:border-brand-green">
                <RadioGroupItem value="PICKUP" />
                <div>
                  <div className="flex items-center gap-2">
                    <Store className="h-4 w-4 text-brand-green" />
                    <span className="font-semibold text-brand-green-dark">Pickup</span>
                  </div>
                  <p className="mt-1 text-sm text-earth-light">
                    155 Gemsbok Street, Lenasia, Extension 1, 1827<br />
                    Mon–Sun: 08:45 – 18:00
                  </p>
                </div>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border-2 border-muted p-4 transition-all has-[[data-state=checked]]:border-brand-green">
                <RadioGroupItem value="DELIVERY" />
                <div>
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-brand-green" />
                    <span className="font-semibold text-brand-green-dark">Delivery</span>
                    <span className="rounded-full bg-brand-green/10 px-2 py-0.5 text-xs font-medium text-brand-green">
                      Free
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-earth-light">Lenasia area only</p>
                </div>
              </label>
            </RadioGroup>

            {fulfillmentType === "DELIVERY" && (
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-brand-green-dark">Select Delivery Address</h3>
                {addresses.length > 0 ? (
                  <RadioGroup
                    value={selectedAddressId}
                    onValueChange={(v) => v && setSelectedAddressId(v)}
                    className="space-y-2"
                  >
                    {addresses.map((addr) => (
                      <label
                        key={addr.id}
                        className="flex cursor-pointer items-start gap-3 rounded-xl border border-muted p-3 transition-all has-[[data-state=checked]]:border-brand-green has-[[data-state=checked]]:bg-brand-green/5"
                      >
                        <RadioGroupItem value={addr.id} />
                        <div>
                          <span className="text-sm font-medium text-earth">{addr.label}</span>
                          <p className="text-xs text-earth-light">
                            {addr.street}, {addr.suburb}, {addr.city}, {addr.postalCode}
                          </p>
                        </div>
                      </label>
                    ))}
                  </RadioGroup>
                ) : (
                  <p className="text-sm text-earth-light">
                    No saved addresses. Please add one in your{" "}
                    <a href="/account/addresses" className="text-brand-green hover:underline">
                      account settings
                    </a>.
                  </p>
                )}
              </div>
            )}

            <button
              onClick={() => {
                if (fulfillmentType === "DELIVERY" && !selectedAddressId) {
                  toast.error("Please select a delivery address");
                  return;
                }
                setStep(2);
              }}
              className="w-full rounded-full bg-brand-green py-3 text-sm font-semibold text-white hover:bg-brand-green-dark"
            >
              Continue to Review
            </button>
          </div>
        )}

        {/* Step 2: Review */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="font-display text-xl font-bold text-brand-green-dark">
              Review Your Order
            </h2>

            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3 rounded-xl bg-cream p-3">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="56px" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-brand-green-dark">{item.name}</p>
                    <p className="text-xs text-earth-light">
                      {formatPrice(item.price)} {formatUnit(item.unit)} × {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-brand-green">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-cream p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-earth-light">Fulfilment</span>
                <span className="font-medium text-earth">
                  {fulfillmentType === "PICKUP" ? "Pickup" : "Delivery (Free)"}
                </span>
              </div>
              {fulfillmentType === "DELIVERY" && selectedAddressId && (
                <div className="flex justify-between text-sm">
                  <span className="text-earth-light">Address</span>
                  <span className="text-right text-xs text-earth">
                    {addresses.find((a) => a.id === selectedAddressId)?.street},{" "}
                    {addresses.find((a) => a.id === selectedAddressId)?.suburb}
                  </span>
                </div>
              )}
              <div className="flex justify-between border-t border-muted pt-2 text-base">
                <span className="font-semibold text-brand-green-dark">Total</span>
                <span className="font-bold text-brand-green">{formatPrice(total)}</span>
              </div>
            </div>

            <div>
              <Label htmlFor="notes">Special Instructions (optional)</Label>
              <Textarea
                id="notes"
                placeholder="Any special instructions?"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-1"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 rounded-full border-2 border-muted py-3 text-sm font-medium text-earth hover:bg-cream"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 rounded-full bg-brand-green py-3 text-sm font-semibold text-white hover:bg-brand-green-dark"
              >
                Continue to Payment
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Payment */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="font-display text-xl font-bold text-brand-green-dark">Payment</h2>

            <div className="flex items-start gap-3 rounded-xl bg-yellow-50 p-4 text-sm">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-yellow-600" />
              <div>
                <p className="font-semibold text-yellow-800">
                  Test Mode — No real payment will be taken.
                </p>
                <p className="mt-1 text-yellow-700">
                  This is a demonstration payment flow only. Enter any details below.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="cardName">Cardholder Name</Label>
                <Input
                  id="cardName"
                  placeholder={userName}
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="cardNumber">Card Number</Label>
                <div className="relative mt-1">
                  <CreditCard className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-earth-light" />
                  <Input
                    id="cardNumber"
                    placeholder="4242 4242 4242 4242"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    maxLength={19}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="expiry">Expiry</Label>
                  <Input
                    id="expiry"
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                    maxLength={5}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    placeholder="123"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 3))}
                    maxLength={3}
                    type="password"
                    className="mt-1"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                disabled={isProcessing}
                className="flex-1 rounded-full border-2 border-muted py-3 text-sm font-medium text-earth hover:bg-cream disabled:opacity-50"
              >
                Back
              </button>
              <button
                onClick={handlePlaceOrder}
                disabled={isProcessing}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-green py-3 text-sm font-semibold text-white hover:bg-brand-green-dark disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  `Pay ${formatPrice(total)}`
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
