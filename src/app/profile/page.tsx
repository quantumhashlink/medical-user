"use client";

import { useState, useEffect } from "react";
import api from "@/lib/api";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useAuth } from "@/context/auth-context";
import { UserProfile } from "@/types";
import { User } from "lucide-react";

export default function ProfilePage() {
  const { user, isAuthenticated } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get("/auth/profile/");
        setProfile(data.data?.profile || data.profile || null);
      } catch {} finally { setLoading(false); }
    };
    if (isAuthenticated) fetchProfile();
    else setLoading(false);
  }, [isAuthenticated]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);
    setMessage("");
    try {
      await api.put("/auth/profile/", { profile });
      setMessage("Profile updated successfully.");
    } catch {
      setMessage("Failed to update profile.");
    } finally { setSaving(false); }
  };

  const handleChange = (field: keyof UserProfile, value: string) => {
    if (!profile) return;
    setProfile({ ...profile, [field]: value });
  };

  if (!isAuthenticated) {
    return <><Header /><main className="mx-auto max-w-xl px-4 py-16 text-center"><p className="text-gray-600">Please login to view your profile.</p></main><Footer /></>;
  }

  return (
    <><Header />
      <main className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-100">
            <User className="h-6 w-6 text-primary-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{user?.first_name} {user?.last_name}</h1>
            <p className="text-sm text-gray-500">{user?.email}</p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><Spinner className="h-8 w-8" /></div>
        ) : profile ? (
          <form onSubmit={handleSave} className="space-y-4">
            {message && (
              <div className={`rounded-lg px-4 py-3 text-sm ${message.includes("success") ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>{message}</div>
            )}
            <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-4">
              <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input id="gender" label="Gender" value={profile.gender || ""} onChange={(e) => handleChange("gender", e.target.value)} />
                <Input id="dob" label="Date of Birth" type="date" value={profile.date_of_birth || ""} onChange={(e) => handleChange("date_of_birth", e.target.value)} />
              </div>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-4">
              <h2 className="text-lg font-semibold text-gray-900">Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2"><Input id="address1" label="Address Line 1" value={profile.address_line_1 || ""} onChange={(e) => handleChange("address_line_1", e.target.value)} /></div>
                <div className="sm:col-span-2"><Input id="address2" label="Address Line 2" value={profile.address_line_2 || ""} onChange={(e) => handleChange("address_line_2", e.target.value)} /></div>
                <Input id="city" label="City" value={profile.city || ""} onChange={(e) => handleChange("city", e.target.value)} />
                <Input id="state" label="State" value={profile.state || ""} onChange={(e) => handleChange("state", e.target.value)} />
                <Input id="country" label="Country" value={profile.country || ""} onChange={(e) => handleChange("country", e.target.value)} />
                <Input id="zip" label="ZIP Code" value={profile.zip_code || ""} onChange={(e) => handleChange("zip_code", e.target.value)} />
              </div>
            </div>
            <Button type="submit" disabled={saving} className="w-full">
              {saving ? <Spinner className="h-4 w-4 text-white" /> : "Save Changes"}
            </Button>
          </form>
        ) : (
          <p className="text-gray-500 text-center py-12">Could not load profile data.</p>
        )}
      </main>
      <Footer />
    </>
  );
}
