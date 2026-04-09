"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { useSession } from "next-auth/react";

export type CartItemType = {
  id: string; // generate unique id for cart item (product id + variants combination)
  productId: string;
  name: string;
  price: number;
  image: string;
  creator: string;
  category?: string | any;
  quantity: number;
  selectedVariants?: Record<string, string>;
  isSelected?: boolean;
};

interface CartContextType {
  items: CartItemType[];
  addToCart: (item: CartItemType) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  toggleSelection: (id: string, isSelected: boolean) => void;
  toggleAllSelection: (isSelected: boolean) => void;
  clearCart: () => void;
  clearSelectedCart: () => void;
  cartCount: number;
  cartTotal: number;
  selectedCartCount: number;
  selectedCartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItemType[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const { status } = useSession();
  const prevStatus = useRef(status);

  // Initial load from storage for unauthenticated sessions
  useEffect(() => {
    if (status !== "authenticated") {
      const stored = localStorage.getItem("tinta_tutur_cart");
      if (stored) {
        try { setItems(JSON.parse(stored)); } catch (e) { }
      }
    }
    setIsLoaded(true);
  }, []);

  // Sync to database or local storage based on Auth Status
  useEffect(() => {
    const syncData = async () => {
      // Transition mapping: Guest -> Logged In (Auto-Merge)
      if (prevStatus.current !== "authenticated" && status === "authenticated") {
        const stored = localStorage.getItem("tinta_tutur_cart");
        if (stored) {
          try {
            const guestItems = JSON.parse(stored);
            if (guestItems.length > 0) {
              await fetch("/api/cart", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(guestItems)
              });
            }
          } catch (e) { console.error(e); }
        }
        
        // After merge, clear guest storage
        localStorage.removeItem("tinta_tutur_cart");

        // Fetch unified cart
        const res = await fetch("/api/cart");
        if (res.ok) {
          const dbItems = await res.json();
          setItems(dbItems);
        }
      } 
      // If just normally initialized as authenticated (Hard reload on logged-in page)
      else if (isLoaded && status === "authenticated" && prevStatus.current === "authenticated") {
         const res = await fetch("/api/cart");
         if (res.ok) {
           const dbItems = await res.json();
           setItems(dbItems);
         }
      }
      
      prevStatus.current = status;
    };

    if (isLoaded) {
      syncData();
    }
  }, [status, isLoaded]);

  // Sync to LocalStorage IF NOT authenticated
  useEffect(() => {
    if (isLoaded && status === "unauthenticated") {
      localStorage.setItem("tinta_tutur_cart", JSON.stringify(items));
    }
  }, [items, isLoaded, status]);

  // ACTION HANDLERS
  const addToCart = async (newItem: CartItemType) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === newItem.id);
      if (existing) {
        return prev.map((i) => i.id === newItem.id ? { ...i, quantity: i.quantity + newItem.quantity } : i);
      }
      return [...prev, { ...newItem, isSelected: true }];
    });

    if (status === "authenticated") {
      await fetch("/api/cart", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newItem)
      });
    }
  };

  const removeFromCart = async (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    if (status === "authenticated") {
      await fetch(`/api/cart?id=${id}`, { method: "DELETE" });
    }
  };

  const updateQuantity = async (id: string, quantity: number) => {
    if (quantity < 1) return;
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity } : i)));
    
    if (status === "authenticated") {
      await fetch("/api/cart", {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, quantity })
      });
    }
  };

  const toggleSelection = async (id: string, isSelected: boolean) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, isSelected } : i)));
    
    if (status === "authenticated") {
      await fetch("/api/cart", {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isSelected })
      });
    }
  };

  const toggleAllSelection = async (isSelected: boolean) => {
    setItems((prev) => prev.map((i) => ({ ...i, isSelected })));
    
    if (status === "authenticated") {
      await fetch("/api/cart", {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "toggleAll", isSelected })
      });
    }
  };

  const clearCart = async () => {
    setItems([]);
    if (status === "authenticated") {
      await fetch("/api/cart?clearAll=true", { method: "DELETE" });
    }
  };

  const clearSelectedCart = async () => {
    setItems((prev) => prev.filter((i) => i.isSelected === false));
    if (status === "authenticated") {
      await fetch("/api/cart?clearSelected=true", { method: "DELETE" });
    }
  };

  const cartCount = items.reduce((acc, i) => acc + i.quantity, 0);
  const cartTotal = items.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const selectedItems = items.filter(i => i.isSelected !== false);
  const selectedCartCount = selectedItems.reduce((acc, i) => acc + i.quantity, 0);
  const selectedCartTotal = selectedItems.reduce((acc, i) => acc + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{
      items, addToCart, removeFromCart, updateQuantity,
      toggleSelection, toggleAllSelection,
      clearCart, clearSelectedCart, cartCount, cartTotal,
      selectedCartCount, selectedCartTotal
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
