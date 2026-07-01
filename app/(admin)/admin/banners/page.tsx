import { Metadata } from "next";

export const metadata: Metadata = { title: "Admin - Banners" };

export default function AdminBannersPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-brand-green-dark">Banners</h1>
      <p className="mt-1 text-earth-light">Manage homepage banners</p>
      <div className="mt-8 rounded-2xl bg-soft-white p-8 text-center shadow-sm">
        <p className="text-earth-light">Banner management coming soon. Current banners are managed via seed data.</p>
      </div>
    </div>
  );
}
