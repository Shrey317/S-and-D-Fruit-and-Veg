import { Leaf } from "lucide-react";

export const dynamic = "force-dynamic";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center justify-center gap-2">
          <Leaf className="h-8 w-8 text-brand-green" />
          <span className="font-display text-2xl font-bold text-brand-green-dark">
            S & D Fruit and Veg
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}
