import React, { Suspense } from "react";
import ProductCard from "@/components/ui/ProductCard";
import ProductSortSelect from "@/components/ui/ProductSortSelect";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Produk – Tinta Tutur",
  description: "Jelajahi koleksi karya dari pengrajin lokal Nusantara.",
};

// Helper to fetch products from our API
async function getProducts(categoryId?: string, sort?: string) {
  try {
    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL ||
      (process.env.NODE_ENV === "development"
        ? "http://localhost:3000"
        : "https://tintaturur.com");

    const url = new URL(`${baseUrl}/api/products`);
    if (categoryId) url.searchParams.set("category", categoryId);
    if (sort) url.searchParams.set("sort", sort);

    const res = await fetch(url.toString(), { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json();
  } catch (error) {
    console.error("[/produk] getProducts error:", error);
    return [];
  }
}

export default async function ProdukPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string }>;
}) {
  const { category: activeCategoryId, sort } = await searchParams;
  
  // Fetch products (filtered or all)
  const products = await getProducts(activeCategoryId, sort);

  // Fetch true categories from DB for dynamic tabs
  let categories: any[] = [];
  try {
    categories = await prisma.category.findMany({
      orderBy: { createdAt: 'asc' }
    });
  } catch(e) {
    console.error("DB Error fetching categories for tabs:", e);
  }

  const activeCategory = categories.find(c => c.id === activeCategoryId);

  return (
    <div className="bg-warm-white min-h-screen pt-[68px]">
      {/* Page header */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full pt-16 pb-20">
        <header className="mb-14 text-center">
          <span className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-sage mb-3 block">
            {activeCategory ? `Koleksi ${activeCategory.name}` : "Koleksi Lengkap"}
          </span>
          <h1 className="font-serif text-[2.8rem] font-bold tracking-[-0.02em] text-text-dark leading-[1.2] mb-4">
            {activeCategory ? activeCategory.name : "Semua Produk"}
          </h1>
          <p className="text-[0.95rem] text-text-mid font-light max-w-2xl mx-auto leading-[1.85]">
            {activeCategory?.description || 
              "Setiap produk menceritakan kisahnya sendiri. Temukan keunikan yang dibuat khusus dari tangan-tangan terampil untuk menghidupkan suasana ruang Anda."}
          </p>
        </header>

        {/* Dynamic Filter tabs */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 pb-6 border-b border-brown/10 gap-4">
          <div className="flex items-center gap-6 overflow-x-auto w-full md:w-auto no-scrollbar scroll-smooth">
            <Link 
              href="/produk"
              className={`text-[0.85rem] whitespace-nowrap transition-all pb-1 ${
                !activeCategoryId 
                  ? "font-semibold text-brown border-b-2 border-brown" 
                  : "font-medium text-text-light hover:text-brown"
              }`}
            >
              Semua Karya
            </Link>
            
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/produk?category=${cat.id}`}
                className={`text-[0.85rem] whitespace-nowrap transition-all pb-1 ${
                  activeCategoryId === cat.id
                    ? "font-semibold text-brown border-b-2 border-brown"
                    : "font-medium text-text-light hover:text-brown"
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
          
          <div className="flex items-center gap-2 text-sm text-text-mid shrink-0">
            <span>Urutkan: </span>
            <Suspense fallback={<div className="w-16 h-4 bg-cream-dark animate-pulse" />}>
              <ProductSortSelect />
            </Suspense>
          </div>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="text-center py-20 text-text-light">
            <div className="w-16 h-16 bg-brown/5 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8 text-brown/30"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </div>
            <p className="text-lg font-serif">Belum ada produk di kategori ini.</p>
            <Link href="/produk" className="text-sm text-brown mt-2 inline-block border-b border-brown/30 hover:border-brown transition-all">Lihat semua produk</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map(
              (product: any) => (
                <ProductCard key={product.id} product={product} />
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}
