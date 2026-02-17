"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import api from "@/lib/api";
import { Store } from "@/types";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { RatingStars } from "@/components/ui/rating-stars";
import { MapPin, Store as StoreIcon } from "lucide-react";

export default function StoresPage() {
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const { data } = await api.get("/vendors/stores/");
        setStores(data.results || data.data || []);
      } catch {} finally { setLoading(false); }
    };
    fetchStores();
  }, []);

  return (
    <><Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Pharmacy Stores</h1>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="rounded-xl border border-gray-200 p-5">
                <Skeleton className="h-6 w-3/4 mb-3" />
                <Skeleton className="h-4 w-1/2 mb-2" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ))}
          </div>
        ) : stores.length === 0 ? (
          <EmptyState title="No stores found" message="No approved stores yet." icon={<StoreIcon className="h-16 w-16" />} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {stores.map((store) => (
              <Link key={store.id} href={`/stores/${store.slug}`} className="group rounded-xl border border-gray-200 bg-white p-5 hover:border-primary-300 hover:shadow-sm transition-all">
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">{store.name}</h3>
                <div className="flex items-center gap-1 mt-1 text-sm text-gray-500">
                  <MapPin className="h-3.5 w-3.5" /> {store.city}, {store.country}
                </div>
                {store.rating > 0 && (
                  <div className="mt-2"><RatingStars rating={store.rating} showValue /></div>
                )}
                {store.description && (
                  <p className="mt-2 text-sm text-gray-500 line-clamp-2">{store.description}</p>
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
