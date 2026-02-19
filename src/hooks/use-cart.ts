import { useState, useEffect, useCallback } from "react";
import type { Product } from "@/data/products";

const CART_KEY = "pengrajin_cart";

export interface CartItem {
  product: Product;
  quantity: number;
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      if (saved) {
        setItems(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load cart:", e);
    }
  }, []);

  // Save cart to localStorage when items change
  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch (e) {
      console.error("Failed to save cart:", e);
    }
  }, [items]);

  const addItem = useCallback((product: Product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }, [removeItem]);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.promoPrice * item.quantity,
    0
  );

  const generateWhatsAppMessage = useCallback(() => {
    if (items.length === 0) return "";

    const productList = items
      .map(
        (item) =>
          `- ${item.product.title} x${item.quantity} = Rp ${(
            item.product.promoPrice * item.quantity
          ).toLocaleString("id-ID")}`
      )
      .join("\n");

    const message = `Halo, saya ingin memesan produk desain rumah:

${productList}

*Total: Rp ${totalPrice.toLocaleString("id-ID")}*

Mohon informasi lebih lanjut untuk proses pembayaran.`;

    return encodeURIComponent(message);
  }, [items, totalPrice]);

  return {
    items,
    isOpen,
    setIsOpen,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
    generateWhatsAppMessage,
  };
}
