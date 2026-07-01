"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/utils";

export function ContactSection() {
  return (
    <section className="bg-soft-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <h2 className="font-display text-3xl font-bold text-brand-green-dark lg:text-4xl">
            Get in Touch
          </h2>
          <p className="mt-2 text-earth-light">
            We&apos;d love to hear from you
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            {/* Phone */}
            <div className="flex items-start gap-4 rounded-2xl bg-cream p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-green/10">
                <Phone className="h-5 w-5 text-brand-green" />
              </div>
              <div>
                <p className="text-sm font-semibold text-brand-green-dark">Call Us</p>
                <a href="tel:0643259288" className="text-sm text-earth hover:text-brand-green">
                  064 325 9288
                </a>
                <span className="mx-2 text-muted-dark">|</span>
                <a href="tel:0835043385" className="text-sm text-earth hover:text-brand-green">
                  083 504 3385
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="flex items-start gap-4 rounded-2xl bg-cream p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366]/10">
                <MessageCircle className="h-5 w-5 text-[#25D366]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-brand-green-dark">WhatsApp</p>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-earth hover:text-brand-green"
                >
                  064 325 9288
                </a>
                <span className="mx-2 text-muted-dark">|</span>
                <a
                  href="https://wa.me/27835043385"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-earth hover:text-brand-green"
                >
                  083 504 3385
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4 rounded-2xl bg-cream p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-green/10">
                <Mail className="h-5 w-5 text-brand-green" />
              </div>
              <div>
                <p className="text-sm font-semibold text-brand-green-dark">Email</p>
                <a href="mailto:drash1731@gmail.com" className="text-sm text-earth hover:text-brand-green">
                  drash1731@gmail.com
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4 rounded-2xl bg-cream p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-green/10">
                <MapPin className="h-5 w-5 text-brand-green" />
              </div>
              <div>
                <p className="text-sm font-semibold text-brand-green-dark">Visit Us</p>
                <p className="text-sm text-earth">
                  155 Gemsbok Street, Lenasia, Extension 1, 1827
                </p>
              </div>
            </div>
          </motion.div>

          {/* Google Maps */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-2xl"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3580.5!2d27.8389!3d-26.3333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zLTI2LjMzMzMsIDI3LjgzODk!5e0!3m2!1sen!2sza!4v1700000000000!5m2!1sen!2sza"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "350px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="S & D Fruit and Veg Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
