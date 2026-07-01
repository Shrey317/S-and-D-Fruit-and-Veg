import Link from "next/link";
import { Leaf, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-brand-green-dark text-white/90">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Leaf className="h-6 w-6 text-brand-orange" />
              <span className="font-display text-xl font-bold text-white">
                S & D Fruit and Veg
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/70">
              Premium quality fruit and vegetables, sourced fresh daily for the
              Lenasia community. Fair prices, exceptional quality.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-body text-sm font-semibold uppercase tracking-wider text-white/50">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/products", label: "Products" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
                { href: "/account", label: "My Account" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-brand-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-body text-sm font-semibold uppercase tracking-wider text-white/50">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:0643259288"
                  className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-brand-orange"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  064 325 9288
                </a>
              </li>
              <li>
                <a
                  href="tel:0835043385"
                  className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-brand-orange"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  083 504 3385
                </a>
              </li>
              <li>
                <a
                  href="mailto:drash1731@gmail.com"
                  className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-brand-orange"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  drash1731@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h3 className="mb-4 font-body text-sm font-semibold uppercase tracking-wider text-white/50">
              Find Us
            </h3>
            <div className="flex items-start gap-2 text-sm text-white/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <p>
                155 Gemsbok Street
                <br />
                Lenasia, Extension 1
                <br />
                1827
              </p>
            </div>
            <p className="mt-3 text-sm text-white/50">
              Mon – Sun: 08:45 – 18:00
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} S & D Fruit and Veg. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
