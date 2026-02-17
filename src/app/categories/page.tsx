"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import api from "@/lib/api";
import { Category } from "@/types";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Grid3X3 } from "lucide-react";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await api.get("/categories/");
        setCategories(data.results || data.data || data || []);
      } catch {} finally { setLoading(false); }
    };
    fetchCategories();
  }, []);

  return (
    <><Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Categories</h1>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1,2,3,4,5,6,7,8].map(i => (
              <Skeleton key={i} className="h-28 w-full rounded-xl" />
            ))}
          </div>
        ) : categories.length === 0 ? (
          <EmptyState title="No categories" message="Categories will appear here once created." icon={<Grid3X3 className="h-16 w-16" />} />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link key={cat.id} href={`/products?category=${cat.id}`} className="flex flex-col items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white p-6 hover:border-primary-300 hover:shadow-sm transition-all text-center">
                <span className="text-base font-semibold text-gray-900">{cat.name}</span>
                {cat.children && cat.children.length > 0 && (
                  <span className="text-xs text-gray-400">{cat.children.length} subcategories</span>
                )}
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
