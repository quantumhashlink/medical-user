"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Pill } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [form, setForm] = useState({
    email: "", password: "", password_confirm: "",
    first_name: "", last_name: "", role: "customer",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.password_confirm) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      await register(form);
      router.push("/");
    } catch (err: any) {
      const details = err.response?.data?.error?.details;
      if (details) {
        const first = Object.values(details).flat()[0];
        setError(String(first));
      } else {
        setError(err.response?.data?.error?.message || "Registration failed.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main className="flex min-h-[70vh] items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Pill className="mx-auto h-10 w-10 text-primary-600 mb-3" />
            <h1 className="text-2xl font-bold text-gray-900">Create an account</h1>
            <p className="mt-1 text-sm text-gray-500">Join our medical marketplace</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
            )}
            <div className="grid grid-cols-2 gap-3">
              <Input id="first_name" label="First Name" name="first_name" value={form.first_name} onChange={handleChange} required />
              <Input id="last_name" label="Last Name" name="last_name" value={form.last_name} onChange={handleChange} required />
            </div>
            <Input id="email" label="Email" type="email" name="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
            <Input id="password" label="Password" type="password" name="password" placeholder="Min 8 characters" value={form.password} onChange={handleChange} required />
            <Input id="password_confirm" label="Confirm Password" type="password" name="password_confirm" placeholder="Repeat password" value={form.password_confirm} onChange={handleChange} required />
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? <Spinner className="h-4 w-4 text-white" /> : "Create Account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-primary-600 hover:text-primary-700">
              Sign in
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
