"use client";

import { motion } from "framer-motion";
import { Truck, Clock, MapPin, Leaf } from "lucide-react";

const items = [
  { icon: Leaf, label: "Fresh Daily", description: "Sourced every morning" },
  { icon: Truck, label: "No Delivery Fee", description: "Free in Lenasia" },
  { icon: MapPin, label: "Local Pickup", description: "In-store available" },
  { icon: Clock, label: "Open 7 Days", description: "08:45 – 18:00 daily" },
];

export function TrustBar() {
  return (
    <section className="bg-soft-white py-8">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 gap-6 lg:grid-cols-4"
        >
          {items.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-xl p-3"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-green/10">
                <item.icon className="h-6 w-6 text-brand-green" />
              </div>
              <div>
                <p className="text-sm font-semibold text-brand-green-dark">
                  {item.label}
                </p>
                <p className="text-xs text-earth-light">{item.description}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
