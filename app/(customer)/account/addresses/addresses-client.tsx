"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addressSchema, type AddressInput } from "@/lib/validations/address";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Plus, Trash2, MapPin, Loader2 } from "lucide-react";
import { addAddressAction, deleteAddressAction } from "@/server/actions/addresses";

interface AddressesClientProps {
  addresses: {
    id: string;
    label: string;
    street: string;
    suburb: string;
    city: string;
    postalCode: string;
    isDefault: boolean;
  }[];
}

export function AddressesClient({ addresses }: AddressesClientProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm<AddressInput>({
    resolver: zodResolver(addressSchema),
    defaultValues: { isDefault: false },
  });

  const onSubmit = async (data: AddressInput) => {
    setIsLoading(true);
    const result = await addAddressAction(data);
    if (result.error) {
      toast.error(result.error);
    } else {
      toast.success("Address added");
      reset();
      setIsOpen(false);
      router.refresh();
    }
    setIsLoading(false);
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    const result = await deleteAddressAction(id);
    if (result.error) {
      toast.error(result.error);
    } else {
      toast.success("Address deleted");
      router.refresh();
    }
    setDeletingId(null);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-brand-green-dark">My Addresses</h1>
          <p className="mt-1 text-earth-light">{addresses.length} saved address{addresses.length !== 1 ? "es" : ""}</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger className="flex items-center gap-2 rounded-full bg-brand-green px-4 py-2 text-sm font-medium text-white hover:bg-brand-green-dark">
            <Plus className="h-4 w-4" /> Add Address
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-display text-brand-green-dark">Add New Address</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
              <div>
                <Label>Label (e.g. Home, Work)</Label>
                <Input {...register("label")} className="mt-1" />
                {errors.label && <p className="mt-1 text-xs text-red-500">{errors.label.message}</p>}
              </div>
              <div>
                <Label>Street Address</Label>
                <Input {...register("street")} className="mt-1" />
                {errors.street && <p className="mt-1 text-xs text-red-500">{errors.street.message}</p>}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Suburb</Label>
                  <Input {...register("suburb")} className="mt-1" />
                  {errors.suburb && <p className="mt-1 text-xs text-red-500">{errors.suburb.message}</p>}
                </div>
                <div>
                  <Label>City</Label>
                  <Input {...register("city")} className="mt-1" />
                  {errors.city && <p className="mt-1 text-xs text-red-500">{errors.city.message}</p>}
                </div>
              </div>
              <div>
                <Label>Postal Code</Label>
                <Input {...register("postalCode")} className="mt-1" />
                {errors.postalCode && <p className="mt-1 text-xs text-red-500">{errors.postalCode.message}</p>}
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={watch("isDefault")} onCheckedChange={(v) => setValue("isDefault", v)} />
                <Label>Set as default address</Label>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-green py-3 text-sm font-semibold text-white hover:bg-brand-green-dark disabled:opacity-50"
              >
                {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                Save Address
              </button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {addresses.length === 0 ? (
        <div className="mt-12 text-center">
          <MapPin className="mx-auto h-12 w-12 text-muted-dark" />
          <p className="mt-4 text-earth-light">No saved addresses yet.</p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {addresses.map((addr) => (
            <div key={addr.id} className="flex items-start justify-between rounded-2xl bg-soft-white p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-brand-green" />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-brand-green-dark">{addr.label}</p>
                    {addr.isDefault && (
                      <span className="rounded-full bg-brand-green/10 px-2 py-0.5 text-xs font-medium text-brand-green">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-earth-light">
                    {addr.street}, {addr.suburb}, {addr.city}, {addr.postalCode}
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleDelete(addr.id)}
                disabled={deletingId === addr.id}
                className="rounded-lg p-2 text-earth-light hover:bg-red-50 hover:text-red-500 disabled:opacity-50"
                aria-label={`Delete ${addr.label} address`}
              >
                {deletingId === addr.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
