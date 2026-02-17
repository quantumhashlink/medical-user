"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import api from "@/lib/api";
import { Product, Review } from "@/types";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "@/components/ui/rating-stars";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/context/cart-context";
import { useAuth } from "@/context/auth-context";
import { formatPrice, formatDate } from "@/lib/utils";
import { ShoppingCart, Minus, Plus, Store, FileWarning, ChevronLeft } from "lucide-react";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const [pRes, rRes] = await Promise.all([
          api.get(`/products/${id}/`),
          api.get(`/reviews/product/${id}/`).catch(() => ({ data: { results: [] } })),
        ]);
        setProduct(pRes.data.data || pRes.data);
        setReviews(rRes.data.results || rRes.data || []);
      } catch {} finally { setLoading(false); }
    };
    if (id) fetch();
  }, [id]);

  const handleAddToCart = async () => {
    if (!product || adding) return;
    setAdding(true);
    try { await addToCart(product.id, quantity); } catch {} finally { setAdding(false); }
  };

  if (loading) return (
    <><Header /><main className="mx-auto max-w-7xl px-4 py-8"><div className="grid md:grid-cols-2 gap-8"><Skeleton className="aspect-square w-full rounded-xl" /><div className="space-y-4"><Skeleton className="h-8 w-3/4" /><Skeleton className="h-6 w-1/2" /><Skeleton className="h-10 w-1/3" /><Skeleton className="h-32 w-full" /></div></div></main><Footer /></>
  );

  if (!product) return (
    <><Header /><main className="mx-auto max-w-7xl px-4 py-16 text-center"><h1 className="text-xl font-semibold text-gray-700">Product not found</h1><Link href="/products" className="mt-4 inline-block text-primary-600 hover:underline">Back to products</Link></main><Footer /></>
  );

  const images = product.images || [];
  const currentImg = images[selectedImage]?.image || product.primary_image;
  const hasDiscount = product.discount_price && product.discount_price < product.price;

  return (
    <><Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/products" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 mb-6">
          <ChevronLeft className="h-4 w-4" /> Back to products
        </Link>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <div className="relative aspect-square overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
              {currentImg ? (
                <Image src={currentImg} alt={product.name} fill className="object-cover" sizes="(max-width:768px)100vw,50vw" />
              ) : (
                <div className="flex h-full items-center justify-center"><FileWarning className="h-16 w-16 text-gray-300" /></div>
              )}
              {hasDiscount && <span className="absolute left-3 top-3 rounded-md bg-red-500 px-2.5 py-1 text-xs font-bold text-white">-{product.discount_percentage}%</span>}
            </div>
            {images.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto">
                {images.map((img, i) => (
                  <button key={img.id} onClick={() => setSelectedImage(i)} className={`relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border-2 ${i === selectedImage ? "border-primary-500" : "border-gray-200"}`}>
                    <Image src={img.image} alt={img.alt_text || product.name} fill className="object-cover" sizes="64px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              {product.requires_prescription && <Badge variant="warning">Prescription Required</Badge>}
              <Badge>{product.medicine_type.toUpperCase()}</Badge>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
            {product.generic_name && <p className="text-sm text-gray-500 mt-1">Generic: {product.generic_name}</p>}

            <div className="mt-3 flex items-center gap-3">
              <RatingStars rating={product.avg_rating} size="md" showValue count={product.review_count} />
            </div>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-gray-900">{formatPrice(product.effective_price)}</span>
              {hasDiscount && <span className="text-lg text-gray-400 line-through">{formatPrice(product.price)}</span>}
            </div>

            <Link href={`/stores/${product.store_slug}`} className="mt-4 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-primary-600">
              <Store className="h-4 w-4" /> {product.store_name}
            </Link>

            {product.description && <p className="mt-4 text-sm text-gray-600 leading-relaxed">{product.description}</p>}

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              {product.manufacturer && <div><span className="text-gray-400">Manufacturer:</span> <span className="font-medium">{product.manufacturer}</span></div>}
              {product.brand && <div><span className="text-gray-400">Brand:</span> <span className="font-medium">{product.brand}</span></div>}
              {product.dosage_form && <div><span className="text-gray-400">Form:</span> <span className="font-medium">{product.dosage_form}</span></div>}
              {product.strength && <div><span className="text-gray-400">Strength:</span> <span className="font-medium">{product.strength}</span></div>}
              {product.pack_size && <div><span className="text-gray-400">Pack Size:</span> <span className="font-medium">{product.pack_size}</span></div>}
            </div>

            <div className="mt-6 border-t border-gray-200 pt-6">
              {product.stock_quantity > 0 ? (
                <>
                  <p className="text-sm text-green-600 font-medium mb-3">In Stock ({product.stock_quantity} available)</p>
                  {isAuthenticated && user?.role === "customer" && (
                    <div className="flex items-center gap-4">
                      <div className="flex items-center rounded-lg border border-gray-300">
                        <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:bg-gray-50"><Minus className="h-4 w-4" /></button>
                        <span className="w-12 text-center text-sm font-medium">{quantity}</span>
                        <button onClick={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))} className="p-2 hover:bg-gray-50"><Plus className="h-4 w-4" /></button>
                      </div>
                      <Button onClick={handleAddToCart} disabled={adding} className="flex-1">
                        <ShoppingCart className="mr-2 h-4 w-4" /> {adding ? "Adding..." : "Add to Cart"}
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <p className="text-sm text-red-500 font-medium">Out of Stock</p>
              )}
            </div>
          </div>
        </div>

        {reviews.length > 0 && (
          <section className="mt-12 border-t border-gray-200 pt-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Customer Reviews ({reviews.length})</h2>
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="rounded-lg border border-gray-200 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <RatingStars rating={review.rating} />
                      <span className="text-sm font-medium text-gray-700">{review.user_name}</span>
                      {review.is_verified_purchase && <Badge variant="success">Verified</Badge>}
                    </div>
                    <span className="text-xs text-gray-400">{formatDate(review.created_at)}</span>
                  </div>
                  {review.title && <p className="text-sm font-semibold text-gray-800">{review.title}</p>}
                  {review.comment && <p className="text-sm text-gray-600 mt-1">{review.comment}</p>}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
