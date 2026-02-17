"use client";

import Link from "next/link";
import { useAuth } from "@/context/auth-context";
import { useCart } from "@/context/cart-context";
import { ShoppingCart, User, LogOut, Search, Pill, Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Pill className="h-7 w-7 text-primary-600" />
            <span className="text-xl font-bold text-gray-900">MedicalStore</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/products" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors">
              Products
            </Link>
            <Link href="/stores" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors">
              Stores
            </Link>
            <Link href="/categories" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors">
              Categories
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/products" className="p-2 text-gray-500 hover:text-primary-600 transition-colors">
              <Search className="h-5 w-5" />
            </Link>

            {isAuthenticated && user?.role === "customer" && (
              <Link href="/cart" className="relative p-2 text-gray-500 hover:text-primary-600 transition-colors">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-primary-600 text-[10px] font-bold text-white">
                    {itemCount}
                  </span>
                )}
              </Link>
            )}

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link href="/profile" className="p-2 text-gray-500 hover:text-primary-600 transition-colors">
                  <User className="h-5 w-5" />
                </Link>
                <button onClick={logout} className="p-2 text-gray-500 hover:text-red-600 transition-colors">
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link href="/login" className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">
                  Login
                </Link>
                <Link href="/register" className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 transition-colors">
                  Register
                </Link>
              </div>
            )}

            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-gray-500">
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-gray-100 py-4 space-y-2">
            <Link href="/products" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg" onClick={() => setMobileOpen(false)}>Products</Link>
            <Link href="/stores" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg" onClick={() => setMobileOpen(false)}>Stores</Link>
            <Link href="/categories" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg" onClick={() => setMobileOpen(false)}>Categories</Link>
            {!isAuthenticated && (
              <>
                <Link href="/login" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg" onClick={() => setMobileOpen(false)}>Login</Link>
                <Link href="/register" className="block px-3 py-2 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-lg" onClick={() => setMobileOpen(false)}>Register</Link>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
