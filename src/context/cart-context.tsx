"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import api from "@/lib/api";
import { Cart } from "@/types";
import { useAuth } from "@/context/auth-context";

interface CartContextType {
  cart: Cart | null;
  isLoading: boolean;
  itemCount: number;
  fetchCart: () => Promise<void>;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  updateQuantity: (itemId: number, quantity: number) => Promise<void>;
  removeItem: (itemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, user } = useAuth();
  const [cart, setCart] = useState<Cart | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated || user?.role !== "customer") return;
    setIsLoading(true);
    try {
      const { data } = await api.get("/cart/");
      setCart(data.data);
    } catch {
      setCart(null);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated, user?.role]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (productId: string, quantity = 1) => {
    await api.post("/cart/add/", { product_id: productId, quantity });
    await fetchCart();
  };

  const updateQuantity = async (itemId: number, quantity: number) => {
    await api.put(`/cart/items/${itemId}/update/`, { quantity });
    await fetchCart();
  };

  const removeItem = async (itemId: number) => {
    await api.delete(`/cart/items/${itemId}/remove/`);
    await fetchCart();
  };

  const clearCart = async () => {
    await api.delete("/cart/clear/");
    await fetchCart();
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        isLoading,
        itemCount: cart?.total_items || 0,
        fetchCart,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
