"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, FileWarning } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "@/components/ui/rating-stars";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (productId: string) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const hasDiscount = product.discount_price && product.discount_price < product.price;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-md">
      <Link href={`/products/${product.id}`} className="relative aspect-square overflow-hidden bg-gray-50">
        {product.primary_image ? (
          <Image
            src={product.primary_image}
            alt={product.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <FileWarning className="h-12 w-12 text-gray-300" />
          </div>
        )}
        {hasDiscount && (
          <span className="absolute left-2 top-2 rounded-md bg-red-500 px-2 py-0.5 text-xs font-bold text-white">
            -{product.discount_percentage}%
          </span>
        )}
        {product.requires_prescription && (
          <Badge variant="warning" className="absolute right-2 top-2">Rx</Badge>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs text-gray-400 mb-1">{product.store_name}</p>
        <Link href={`/products/${product.id}`}>
          <h3 className="text-sm font-medium text-gray-900 line-clamp-2 hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        {product.avg_rating > 0 && (
          <div className="mt-1.5">
            <RatingStars rating={product.avg_rating} count={product.review_count} />
          </div>
        )}

        <div className="mt-auto pt-3 flex items-end justify-between">
          <div>
            <span className="text-lg font-bold text-gray-900">
              {formatPrice(product.effective_price)}
            </span>
            {hasDiscount && (
              <span className="ml-2 text-sm text-gray-400 line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
          {onAddToCart && product.stock_quantity > 0 && (
            <button
              onClick={(e) => { e.preventDefault(); onAddToCart(product.id); }}
              className="rounded-lg bg-primary-50 p-2 text-primary-600 hover:bg-primary-100 transition-colors"
            >
              <ShoppingCart className="h-4 w-4" />
            </button>
          )}
        </div>

        {product.stock_quantity === 0 && (
          <p className="mt-2 text-xs font-medium text-red-500">Out of Stock</p>
        )}
      </div>
    </div>
  );
}
