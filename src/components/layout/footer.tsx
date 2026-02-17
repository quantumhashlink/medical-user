import Link from "next/link";
import { Pill } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Pill className="h-6 w-6 text-primary-600" />
              <span className="text-lg font-bold text-gray-900">MedicalStore</span>
            </div>
            <p className="text-sm text-gray-500">Your trusted multi-vendor online pharmacy platform. Quality medicine delivered to your doorstep.</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Shop</h4>
            <ul className="space-y-2">
              <li><Link href="/products" className="text-sm text-gray-500 hover:text-primary-600">All Products</Link></li>
              <li><Link href="/categories" className="text-sm text-gray-500 hover:text-primary-600">Categories</Link></li>
              <li><Link href="/stores" className="text-sm text-gray-500 hover:text-primary-600">Stores</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Account</h4>
            <ul className="space-y-2">
              <li><Link href="/profile" className="text-sm text-gray-500 hover:text-primary-600">My Profile</Link></li>
              <li><Link href="/orders" className="text-sm text-gray-500 hover:text-primary-600">My Orders</Link></li>
              <li><Link href="/cart" className="text-sm text-gray-500 hover:text-primary-600">Cart</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Support</h4>
            <ul className="space-y-2">
              <li><span className="text-sm text-gray-500">support@medicalstore.com</span></li>
              <li><span className="text-sm text-gray-500">+1 (800) MED-STORE</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-8 text-center">
          <p className="text-xs text-gray-400">&copy; {new Date().getFullYear()} MedicalStore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
