"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/utils";

export function AboutSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/3] overflow-hidden rounded-2xl"
          >
            <Image
              src="https://res.cloudinary.com/demo/image/upload/v1/samples/food/fish-vegetables"
              alt="Fresh produce at S & D Fruit and Veg"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl font-bold text-brand-green-dark lg:text-4xl">
              About S & D Fruit and Veg
            </h2>

            <p className="mt-6 leading-relaxed text-earth">
              We&apos;re a family-run fruit and veg store proudly serving
              Lenasia and the surrounding community. We source fresh produce
              daily, keeping our prices fair and our quality high.
            </p>

            <p className="mt-4 leading-relaxed text-earth">
              Whether you pop in-store or place an order for local delivery,
              you&apos;ll always get the best. We believe in honest pricing,
              fresh produce, and treating every customer like family.
            </p>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-brand-orange-light hover:shadow-lg"
            >
              <MessageCircle className="h-4 w-4" />
              Chat With Us on WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
