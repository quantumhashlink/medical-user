"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useCart } from "@/context/cart-context";
import { useAuth } from "@/context/auth-context";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, fetchCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    full_name: "", phone: "", address_line_1: "", address_line_2: "",
    city: "", state: "", country: "", zip_code: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/orders/create/", {
        shipping_address: form,
        payment_method: "cod",
      });
      await fetchCart();
      router.push("/orders?success=true");
    } catch (err: any) {
      setError(err.response?.data?.error?.message || "Failed to place order.");
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated || user?.role !== "customer" || !cart || cart.items.length === 0) {
    return (
      <><Header /><main className="mx-auto max-w-3xl px-4 py-16 text-center"><h1 className="text-xl font-semibold text-gray-700">Your cart is empty</h1></main><Footer /></>
    );
  }

  const subtotal = cart.subtotal;
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <><Header />
      <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Checkout</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Shipping Address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input id="full_name" label="Full Name" name="full_name" value={form.full_name} onChange={handleChange} required />
              <Input id="phone" label="Phone" name="phone" value={form.phone} onChange={handleChange} required />
              <div className="sm:col-span-2"><Input id="address_line_1" label="Address Line 1" name="address_line_1" value={form.address_line_1} onChange={handleChange} required /></div>
              <div className="sm:col-span-2"><Input id="address_line_2" label="Address Line 2" name="address_line_2" value={form.address_line_2} onChange={handleChange} /></div>
              <Input id="city" label="City" name="city" value={form.city} onChange={handleChange} required />
              <Input id="state" label="State" name="state" value={form.state} onChange={handleChange} required />
              <Input id="country" label="Country" name="country" value={form.country} onChange={handleChange} required />
              <Input id="zip_code" label="ZIP Code" name="zip_code" value={form.zip_code} onChange={handleChange} required />
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
            <div className="space-y-2 text-sm">
              {cart.items.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span className="text-gray-600">{item.product_detail.name} x{item.quantity}</span>
                  <span className="font-medium">{formatPrice(item.line_total)}</span>
                </div>
              ))}
              <div className="border-t border-gray-200 pt-2 mt-2 space-y-1">
                <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Tax (8%)</span><span>{formatPrice(tax)}</span></div>
                <div className="flex justify-between font-bold text-lg pt-1"><span>Total</span><span>{formatPrice(total)}</span></div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Payment Method</h2>
            <p className="text-sm text-gray-500">Cash on Delivery (COD)</p>
          </div>

          <Button type="submit" disabled={loading} size="lg" className="w-full">
            {loading ? <Spinner className="h-5 w-5 text-white" /> : `Place Order - ${formatPrice(total)}`}
          </Button>
        </form>
      </main>
      <Footer />
    </>
  );
}
