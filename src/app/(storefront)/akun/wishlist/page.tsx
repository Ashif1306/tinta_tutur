"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useWishlist } from "@/contexts/WishlistContext";
import ProductCard from "@/components/ui/ProductCard";
import AccountLayout from "@/components/account/AccountLayout";

export default function AkunWishlistPage() {
  const { wishlistIds, wishlistCount } = useWishlist();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWishlistProducts() {
      try {
        const res = await fetch("/api/products");
        if (res.ok) {
          const allProducts = await res.json();
          const filtered = allProducts.filter((p: any) => wishlistIds.includes(p.id));
          setProducts(filtered);
        }
      } catch (err) {
        console.error("Failed fetching wishlist products", err);
      } finally {
        setLoading(false);
      }
    }
    
    if (wishlistIds.length > 0) {
      fetchWishlistProducts();
    } else {
      setProducts([]);
      setLoading(false);
    }
  }, [wishlistIds]);

  return (
    <AccountLayout>
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-cream-dark">
        <div>
          <h1 className="font-serif text-[1.8rem] font-bold text-text-dark">
            Wishlist Kamu
          </h1>
          <p className="text-[0.87rem] text-text-light font-light mt-1">
            {wishlistCount} produk tersimpan
          </p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-text-light">
          Memuat produk favorit...
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-16 bg-cream border border-cream-dark rounded-2xl w-full">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-16 h-16 text-text-light/30 mx-auto mb-4">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          <p className="text-[0.95rem] text-text-mid mb-4">Mungkin suatu saat kamu akan menaruh hati pada suatu karya.</p>
          <Link href="/produk" className="inline-flex items-center gap-2 text-brown font-semibold bg-white border border-brown/20 px-5 py-2.5 rounded-full hover:border-brown transition-all">
            Mulai Eksplorasi
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </AccountLayout>
  );
}
