import { Metadata } from "next";

export const metadata: Metadata = { title: "Admin - Settings" };

export default function AdminSettingsPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-brand-green-dark">Settings</h1>
      <p className="mt-1 text-earth-light">Store configuration</p>
      <div className="mt-8 space-y-4">
        <div className="rounded-2xl bg-soft-white p-6 shadow-sm">
          <h2 className="font-display text-lg font-bold text-brand-green-dark">Store Information</h2>
          <div className="mt-4 space-y-2 text-sm text-earth">
            <p><strong>Store Name:</strong> S & D Fruit and Veg</p>
            <p><strong>Address:</strong> 155 Gemsbok Street, Lenasia, Extension 1, 1827</p>
            <p><strong>Phone:</strong> 064 325 9288 / 083 504 3385</p>
            <p><strong>Email:</strong> drash1731@gmail.com</p>
            <p><strong>Hours:</strong> Mon–Sun: 08:45 – 18:00</p>
            <p><strong>Currency:</strong> ZAR (R)</p>
            <p><strong>Delivery Area:</strong> Lenasia only (free)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
