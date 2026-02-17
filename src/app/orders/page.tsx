"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import api from "@/lib/api";
import { Order } from "@/types";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { formatPrice, formatDate } from "@/lib/utils";
import { Package } from "lucide-react";

const statusVariant: Record<string, "default" | "success" | "warning" | "error" | "info"> = {
  pending: "warning", confirmed: "info", processing: "info",
  shipped: "info", delivered: "success", cancelled: "error", refunded: "error",
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get("/orders/my-orders/");
        setOrders(data.results || data.data || []);
      } catch {} finally { setLoading(false); }
    };
    fetchOrders();
  }, []);

  return (
    <><Header />
      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">My Orders</h1>

        {loading ? (
          <div className="space-y-4">{[1,2,3].map(i => <Skeleton key={i} className="h-24 w-full rounded-xl" />)}</div>
        ) : orders.length === 0 ? (
          <EmptyState title="No orders yet" message="Browse products and place your first order." icon={<Package className="h-16 w-16" />} />
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <Link key={order.id} href={`/orders/${order.id}`} className="block rounded-xl border border-gray-200 bg-white p-5 hover:border-primary-300 hover:shadow-sm transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-gray-900">{order.order_number}</span>
                      <Badge variant={statusVariant[order.status] || "default"}>{order.status}</Badge>
                    </div>
                    <p className="text-xs text-gray-500">{order.store_name} &middot; {order.item_count} item(s) &middot; {formatDate(order.ordered_at)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">{formatPrice(order.total)}</p>
                    <p className="text-xs text-gray-400">{order.payment_status}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
