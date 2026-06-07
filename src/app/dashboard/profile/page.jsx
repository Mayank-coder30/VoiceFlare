
"use client";
import DashboardLayout from "@/components/DashboardLayout";
import ProfileForm from "./ProfileForm";

export default function ProfilePage() {
  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Profile</h1>
        <p className="text-indigo-200 text-lg mb-6">Manage your account information and personalize your profile.</p>
      </div>
      <ProfileForm />
    </DashboardLayout>
  );
}
