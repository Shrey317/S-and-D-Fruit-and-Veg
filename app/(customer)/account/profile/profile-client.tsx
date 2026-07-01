"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { updateProfileAction, changePasswordAction } from "@/server/actions/profile";

interface ProfileClientProps {
  user: { id: string; name: string; email: string };
}

export function ProfileClient({ user }: ProfileClientProps) {
  const router = useRouter();
  const [isProfileLoading, setIsProfileLoading] = useState(false);
  const [isPasswordLoading, setIsPasswordLoading] = useState(false);

  const profileForm = useForm({ defaultValues: { name: user.name, email: user.email } });
  const passwordForm = useForm({ defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" } });

  const onProfileSubmit = async (data: { name: string; email: string }) => {
    setIsProfileLoading(true);
    const result = await updateProfileAction(data);
    if (result.error) toast.error(result.error);
    else { toast.success("Profile updated"); router.refresh(); }
    setIsProfileLoading(false);
  };

  const onPasswordSubmit = async (data: { currentPassword: string; newPassword: string; confirmPassword: string }) => {
    if (data.newPassword !== data.confirmPassword) { toast.error("Passwords do not match"); return; }
    if (data.newPassword.length < 8) { toast.error("Password must be at least 8 characters"); return; }
    setIsPasswordLoading(true);
    const result = await changePasswordAction(data);
    if (result.error) toast.error(result.error);
    else { toast.success("Password changed"); passwordForm.reset(); }
    setIsPasswordLoading(false);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="font-display text-3xl font-bold text-brand-green-dark">My Profile</h1>

      <div className="mt-8 rounded-2xl bg-soft-white p-6 shadow-sm">
        <h2 className="font-display text-lg font-bold text-brand-green-dark">Personal Details</h2>
        <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="mt-4 space-y-4">
          <div>
            <Label>Name</Label>
            <Input {...profileForm.register("name")} className="mt-1" />
          </div>
          <div>
            <Label>Email</Label>
            <Input type="email" {...profileForm.register("email")} className="mt-1" />
          </div>
          <button type="submit" disabled={isProfileLoading} className="flex items-center gap-2 rounded-full bg-brand-green px-6 py-2.5 text-sm font-medium text-white hover:bg-brand-green-dark disabled:opacity-50">
            {isProfileLoading && <Loader2 className="h-4 w-4 animate-spin" />} Save Changes
          </button>
        </form>
      </div>

      <div className="mt-6 rounded-2xl bg-soft-white p-6 shadow-sm">
        <h2 className="font-display text-lg font-bold text-brand-green-dark">Change Password</h2>
        <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="mt-4 space-y-4">
          <div>
            <Label>Current Password</Label>
            <Input type="password" {...passwordForm.register("currentPassword")} className="mt-1" />
          </div>
          <div>
            <Label>New Password</Label>
            <Input type="password" {...passwordForm.register("newPassword")} className="mt-1" />
          </div>
          <div>
            <Label>Confirm New Password</Label>
            <Input type="password" {...passwordForm.register("confirmPassword")} className="mt-1" />
          </div>
          <button type="submit" disabled={isPasswordLoading} className="flex items-center gap-2 rounded-full bg-brand-green px-6 py-2.5 text-sm font-medium text-white hover:bg-brand-green-dark disabled:opacity-50">
            {isPasswordLoading && <Loader2 className="h-4 w-4 animate-spin" />} Change Password
          </button>
        </form>
      </div>
    </div>
  );
}
