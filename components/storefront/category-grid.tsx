"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { CategoryWithCount } from "@/types";

const categoryImages: Record<string, string> = {
  fruits: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/pot-mussels",
  vegetables: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/fish-vegetables",
  herbs: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/spices",
  salads: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/dessert",
  "special-offers": "https://res.cloudinary.com/demo/image/upload/v1/samples/food/pot-mussels",
};

interface CategoryGridProps {
  categories: CategoryWithCount[];
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  if (!categories.length) return null;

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
            Shop by Category
          </h2>
          <p className="mt-2 text-earth-light">
            Browse our fresh produce by category
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Link
                href={`/products?category=${category.id}`}
                className="group relative block aspect-[4/3] overflow-hidden rounded-2xl"
              >
                <Image
                  src={
                    category.image ||
                    categoryImages[category.slug] ||
                    "https://res.cloudinary.com/demo/image/upload/v1/samples/food/spices"
                  }
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-green-dark/80 via-brand-green-dark/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-display text-lg font-bold text-white">
                    {category.name}
                  </h3>
                  <p className="text-sm text-white/70">
                    {category._count.products} products
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
