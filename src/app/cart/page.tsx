"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/context/cart-context";
import { useAuth } from "@/context/auth-context";
import { formatPrice } from "@/lib/utils";
import { Minus, Plus, Trash2, ShoppingBag, FileWarning } from "lucide-react";

export default function CartPage() {
  const { cart, isLoading, updateQuantity, removeItem, clearCart, fetchCart } = useCart();
  const { isAuthenticated, user } = useAuth();

  useEffect(() => { fetchCart(); }, [fetchCart]);

  if (!isAuthenticated || user?.role !== "customer") {
    return (
      <><Header /><main className="mx-auto max-w-7xl px-4 py-16 text-center"><h1 className="text-xl font-semibold text-gray-700">Please login as a customer to view your cart</h1><Link href="/login" className="mt-4 inline-block text-primary-600 hover:underline">Login</Link></main><Footer /></>
    );
  }

  if (isLoading) {
    return (
      <><Header /><main className="mx-auto max-w-7xl px-4 py-8"><h1 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart</h1><div className="space-y-4">{[1,2,3].map(i => <div key={i} className="flex gap-4 p-4 border rounded-xl"><Skeleton className="h-20 w-20 rounded-lg" /><div className="flex-1 space-y-2"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-4 w-1/3" /></div></div>)}</div></main><Footer /></>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <><Header /><main className="mx-auto max-w-7xl px-4 py-8"><h1 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart</h1><EmptyState title="Your cart is empty" message="Browse products and add items to your cart." icon={<ShoppingBag className="h-16 w-16" />} /><div className="text-center mt-4"><Link href="/products"><Button>Browse Products</Button></Link></div></main><Footer /></>
    );
  }

  return (
    <><Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Shopping Cart ({cart.total_items})</h1>
          <button onClick={clearCart} className="text-sm text-red-500 hover:text-red-700">Clear Cart</button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-3">
            {cart.items.map((item) => (
              <div key={item.id} className="flex gap-4 rounded-xl border border-gray-200 bg-white p-4">
                <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-gray-50">
                  {item.product_detail.primary_image ? (
                    <Image src={item.product_detail.primary_image} alt={item.product_detail.name} fill className="object-cover" sizes="80px" />
                  ) : (
                    <div className="flex h-full items-center justify-center"><FileWarning className="h-8 w-8 text-gray-300" /></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <Link href={`/products/${item.product_detail.id}`} className="text-sm font-medium text-gray-900 hover:text-primary-600 line-clamp-1">{item.product_detail.name}</Link>
                  <p className="text-xs text-gray-400 mt-0.5">{item.product_detail.store_name}</p>
                  <p className="text-sm font-semibold text-gray-900 mt-1">{formatPrice(item.product_detail.effective_price)}</p>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button onClick={() => removeItem(item.id)} className="p-1 text-gray-400 hover:text-red-500"><Trash2 className="h-4 w-4" /></button>
                  <div className="flex items-center rounded-lg border border-gray-300">
                    <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="p-1.5 hover:bg-gray-50"><Minus className="h-3 w-3" /></button>
                    <span className="w-8 text-center text-xs font-medium">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1.5 hover:bg-gray-50"><Plus className="h-3 w-3" /></button>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">{formatPrice(item.line_total)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="rounded-xl border border-gray-200 bg-white p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span className="font-medium">{formatPrice(cart.subtotal)}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Tax (8%)</span><span className="font-medium">{formatPrice(cart.subtotal * 0.08)}</span></div>
                <div className="flex justify-between border-t border-gray-200 pt-2 mt-2"><span className="font-semibold text-gray-900">Total</span><span className="font-bold text-lg">{formatPrice(cart.subtotal * 1.08)}</span></div>
              </div>
              <Link href="/checkout" className="mt-6 block"><Button className="w-full" size="lg">Proceed to Checkout</Button></Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
