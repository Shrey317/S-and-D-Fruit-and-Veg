"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";

export function HoursSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-lg"
        >
          <div className="rounded-2xl bg-soft-white p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-green/10">
              <Clock className="h-7 w-7 text-brand-green" />
            </div>

            <h2 className="font-display text-2xl font-bold text-brand-green-dark">
              Opening Hours
            </h2>

            <div className="mt-6 space-y-2">
              <div className="flex items-center justify-between rounded-lg bg-cream px-4 py-3">
                <span className="text-sm font-medium text-earth">
                  Monday – Sunday
                </span>
                <span className="text-sm font-semibold text-brand-green">
                  08:45 – 18:00
                </span>
              </div>
            </div>

            <p className="mt-4 text-xs text-earth-light">
              Hours may vary on public holidays.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
