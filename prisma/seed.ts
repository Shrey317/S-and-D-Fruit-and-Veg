import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import bcrypt from "bcryptjs";

const adapter = new PrismaNeon({
  connectionString: process.env.DATABASE_URL!,
});
const db = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...\n");

  // ═══════════════════════════════════════
  // 1. ADMIN USER
  // ═══════════════════════════════════════
  const adminPassword = await bcrypt.hash("admin123456", 12);
  const admin = await db.user.upsert({
    where: { email: "admin@sdfruitandveg.co.za" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@sdfruitandveg.co.za",
      hashedPassword: adminPassword,
      role: "ADMIN",
    },
  });
  console.log(`✅ Admin user: ${admin.email}`);

  // ═══════════════════════════════════════
  // 2. TEST CUSTOMER
  // ═══════════════════════════════════════
  const customerPassword = await bcrypt.hash("customer123", 12);
  const customer = await db.user.upsert({
    where: { email: "test@customer.co.za" },
    update: {},
    create: {
      name: "Test Customer",
      email: "test@customer.co.za",
      hashedPassword: customerPassword,
      role: "CUSTOMER",
    },
  });
  console.log(`✅ Test customer: ${customer.email}`);

  // ═══════════════════════════════════════
  // 3. CATEGORIES
  // ═══════════════════════════════════════
  const categoriesData = [
    { name: "Fruits", slug: "fruits", description: "Fresh seasonal fruits", sortOrder: 1 },
    { name: "Vegetables", slug: "vegetables", description: "Farm-fresh vegetables", sortOrder: 2 },
    { name: "Herbs & Aromatics", slug: "herbs", description: "Fresh herbs and aromatics", sortOrder: 3 },
    { name: "Salads & Greens", slug: "salads", description: "Leafy greens and salad mixes", sortOrder: 4 },
    { name: "Special Offers", slug: "special-offers", description: "Weekly deals and special prices", sortOrder: 5 },
  ];

  const categories: Record<string, string> = {};
  for (const cat of categoriesData) {
    const category = await db.category.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
    categories[cat.slug] = category.id;
  }
  console.log(`✅ ${Object.keys(categories).length} categories created`);

  // ═══════════════════════════════════════
  // 4. PRODUCTS
  // ═══════════════════════════════════════
  const productsData = [
    // FRUITS
    {
      name: "Royal Gala Apples", slug: "royal-gala-apples",
      description: "Sweet, crisp Royal Gala apples perfect for snacking and baking. Sourced from South African orchards.",
      price: 12.99, unit: "PER_KG", categoryId: categories["fruits"],
      isFeatured: true, isOnSale: false, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/pot-mussels",
    },
    {
      name: "Bananas", slug: "bananas",
      description: "Perfectly ripe bananas, ideal for smoothies, cereals, or eating fresh.",
      price: 14.99, unit: "PER_KG", categoryId: categories["fruits"],
      isFeatured: true, isOnSale: false, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/dessert",
    },
    {
      name: "Strawberries (Punnet)", slug: "strawberries-punnet",
      description: "Juicy, sweet strawberries in a 250g punnet. Perfect for desserts.",
      price: 24.99, unit: "EACH", categoryId: categories["fruits"],
      isFeatured: true, isOnSale: true, compareAtPrice: 29.99, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/spices",
    },
    {
      name: "Oranges", slug: "oranges",
      description: "Fresh navel oranges, packed with vitamin C. Great for juicing.",
      price: 9.99, unit: "PER_KG", categoryId: categories["fruits"],
      isFeatured: false, isOnSale: false, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/pot-mussels",
    },
    {
      name: "Watermelon", slug: "watermelon",
      description: "Large, sweet watermelon — a summer favourite.",
      price: 39.99, unit: "EACH", categoryId: categories["fruits"],
      isFeatured: false, isOnSale: false, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/dessert",
    },
    {
      name: "Grapes (Red)", slug: "grapes-red",
      description: "Sweet, seedless red grapes, great for snacking.",
      price: 34.99, unit: "PER_KG", categoryId: categories["fruits"],
      isFeatured: false, isOnSale: false, stockStatus: "LOW_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/spices",
    },
    // VEGETABLES
    {
      name: "Tomatoes", slug: "tomatoes",
      description: "Firm, ripe tomatoes perfect for salads, cooking, and sandwiches.",
      price: 16.99, unit: "PER_KG", categoryId: categories["vegetables"],
      isFeatured: true, isOnSale: false, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/fish-vegetables",
    },
    {
      name: "Potatoes", slug: "potatoes",
      description: "Versatile, high-quality potatoes for roasting, mashing, or frying.",
      price: 11.99, unit: "PER_KG", categoryId: categories["vegetables"],
      isFeatured: true, isOnSale: false, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/fish-vegetables",
    },
    {
      name: "Onions", slug: "onions",
      description: "Essential cooking onions — a kitchen staple.",
      price: 8.99, unit: "PER_KG", categoryId: categories["vegetables"],
      isFeatured: false, isOnSale: false, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/spices",
    },
    {
      name: "Broccoli", slug: "broccoli",
      description: "Fresh, green broccoli heads full of nutrients.",
      price: 19.99, unit: "EACH", categoryId: categories["vegetables"],
      isFeatured: true, isOnSale: false, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/fish-vegetables",
    },
    {
      name: "Butternut Squash", slug: "butternut-squash",
      description: "Sweet butternut squash, perfect for soups and roasting.",
      price: 14.99, unit: "EACH", categoryId: categories["vegetables"],
      isFeatured: false, isOnSale: true, compareAtPrice: 19.99, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/pot-mussels",
    },
    {
      name: "Carrots", slug: "carrots",
      description: "Fresh, sweet carrots — great for cooking, juicing, or snacking.",
      price: 9.99, unit: "PER_KG", categoryId: categories["vegetables"],
      isFeatured: false, isOnSale: false, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/spices",
    },
    {
      name: "Green Peppers", slug: "green-peppers",
      description: "Crisp green bell peppers for salads and stir-fries.",
      price: 24.99, unit: "PER_KG", categoryId: categories["vegetables"],
      isFeatured: false, isOnSale: false, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/fish-vegetables",
    },
    // HERBS
    {
      name: "Fresh Coriander (Bunch)", slug: "fresh-coriander",
      description: "Aromatic, fresh coriander bunch.",
      price: 7.99, unit: "EACH", categoryId: categories["herbs"],
      isFeatured: true, isOnSale: false, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/spices",
    },
    {
      name: "Fresh Mint (Bunch)", slug: "fresh-mint",
      description: "Fresh mint leaves — perfect for teas and cooking.",
      price: 7.99, unit: "EACH", categoryId: categories["herbs"],
      isFeatured: false, isOnSale: false, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/spices",
    },
    {
      name: "Ginger Root", slug: "ginger-root",
      description: "Fresh ginger root for cooking and health remedies.",
      price: 49.99, unit: "PER_KG", categoryId: categories["herbs"],
      isFeatured: false, isOnSale: false, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/spices",
    },
    // SALADS
    {
      name: "Lettuce (Iceberg)", slug: "lettuce-iceberg",
      description: "Crisp iceberg lettuce head for salads and wraps.",
      price: 14.99, unit: "EACH", categoryId: categories["salads"],
      isFeatured: false, isOnSale: false, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/fish-vegetables",
    },
    {
      name: "Spinach (Bunch)", slug: "spinach-bunch",
      description: "Fresh spinach leaves, rich in iron and vitamins.",
      price: 12.99, unit: "EACH", categoryId: categories["salads"],
      isFeatured: false, isOnSale: false, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/fish-vegetables",
    },
    // SPECIAL OFFERS
    {
      name: "Mixed Fruit Box", slug: "mixed-fruit-box",
      description: "A curated selection of seasonal fruits in a convenient box. Perfect for the whole family.",
      price: 89.99, unit: "EACH", categoryId: categories["special-offers"],
      isFeatured: true, isOnSale: true, compareAtPrice: 119.99, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/dessert",
    },
    {
      name: "Vegetable Bundle", slug: "vegetable-bundle",
      description: "Fresh vegetable mix: tomatoes, onions, potatoes, carrots, and peppers.",
      price: 69.99, unit: "EACH", categoryId: categories["special-offers"],
      isFeatured: false, isOnSale: true, compareAtPrice: 89.99, stockStatus: "IN_STOCK",
      image: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/fish-vegetables",
    },
  ] as const;

  let productCount = 0;
  for (const prod of productsData) {
    const { image, ...rest } = prod;
    const compareAtPrice = "compareAtPrice" in rest ? (rest as { compareAtPrice: number }).compareAtPrice : null;
    const { name, slug, description, price, unit, categoryId, isFeatured, isOnSale, stockStatus } = rest;
    await db.product.upsert({
      where: { slug },
      update: {},
      create: {
        name,
        slug,
        description,
        price,
        unit,
        categoryId,
        isFeatured,
        isOnSale,
        stockStatus,
        compareAtPrice,
        isAvailable: true,
        images: {
          create: [{ url: image, altText: name, sortOrder: 0 }],
        },
      },
    });
    productCount++;
  }
  console.log(`✅ ${productCount} products seeded`);

  // ═══════════════════════════════════════
  // 5. TEST ADDRESS
  // ═══════════════════════════════════════
  await db.address.upsert({
    where: { id: "test-address-1" },
    update: {},
    create: {
      id: "test-address-1",
      userId: customer.id,
      label: "Home",
      street: "42 Springbok Road",
      suburb: "Extension 2",
      city: "Lenasia",
      postalCode: "1827",
      isDefault: true,
    },
  });
  console.log(`✅ Test address created`);

  // ═══════════════════════════════════════
  // 6. SETTINGS
  // ═══════════════════════════════════════
  const settingsData = [
    { key: "store_name", value: "S & D Fruit and Veg" },
    { key: "store_address", value: "155 Gemsbok Street, Lenasia, Extension 1, 1827" },
    { key: "store_phone_1", value: "064 325 9288" },
    { key: "store_phone_2", value: "083 504 3385" },
    { key: "store_email", value: "drash1731@gmail.com" },
    { key: "store_hours", value: "Mon – Sun: 08:45 – 18:00" },
    { key: "delivery_area", value: "Lenasia" },
    { key: "delivery_fee", value: "0" },
    { key: "whatsapp_number", value: "0643259288" },
    { key: "currency", value: "ZAR" },
  ];

  for (const s of settingsData) {
    await db.setting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: s,
    });
  }
  console.log(`✅ ${settingsData.length} settings configured`);

  console.log("\n🎉 Seed complete!");
  console.log("────────────────────────────────");
  console.log("Admin login: admin@sdfruitandveg.co.za / admin123456");
  console.log("Customer login: test@customer.co.za / customer123");
  console.log("────────────────────────────────\n");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
