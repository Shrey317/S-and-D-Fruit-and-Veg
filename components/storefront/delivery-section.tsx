"use client";

import { motion } from "framer-motion";
import { Truck, Store, CheckCircle } from "lucide-react";

export function DeliverySection() {
  return (
    <section className="bg-brand-green-dark py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-bold text-white lg:text-4xl">
            We Deliver in Lenasia
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/75">
            We currently deliver within Lenasia only. No delivery fees. No
            hidden charges. Simply place your order and we&apos;ll bring it to
            your door.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
            <Truck className="h-8 w-8 text-brand-orange" />
            <h3 className="mt-4 font-display text-lg font-bold text-white">
              Free Delivery
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              No delivery fees for orders within the Lenasia area. We keep it
              simple and fair.
            </p>
          </div>

          <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
            <Store className="h-8 w-8 text-brand-orange" />
            <h3 className="mt-4 font-display text-lg font-bold text-white">
              In-Store Pickup
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Prefer to collect? Place your order online and pick it up at our
              store when it&apos;s ready.
            </p>
          </div>

          <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm sm:col-span-2 lg:col-span-1">
            <CheckCircle className="h-8 w-8 text-brand-orange" />
            <h3 className="mt-4 font-display text-lg font-bold text-white">
              No Hidden Charges
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              What you see is what you pay. Transparent pricing on everything we
              sell.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
