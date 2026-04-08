import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/produk/ProductGallery";
import ProductContent from "@/components/produk/ProductContent";
import ProductTabs from "@/components/produk/ProductTabs";
import NewsletterStrip from "@/components/ui/NewsletterStrip";
import { formatPrice } from "@/data/products";

// Fetch a single product from our API
async function getProduct(id: string) {
  try {
    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL ||
      (process.env.NODE_ENV === "development"
        ? "http://localhost:3000"
        : "https://tintaturur.com");

    const res = await fetch(`${baseUrl}/api/products/${id}`, {
      cache: "no-store",
    });

    if (res.status === 404) return null;
    if (!res.ok) throw new Error("Failed to fetch product");

    return res.json();
  } catch (error) {
    console.error(`[/produk/${id}] getProduct error:`, error);
    return null;
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);


  // Show 404 if product doesn't exist
  if (!product) {
    notFound();
  }

  const galleryImages = [
    product.image,
    ...(product.gallery || []),
  ];

  return (
    <>
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full pt-[40px] mb-[80px]">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-10 overflow-x-auto whitespace-nowrap scrollbar-hide">
          <Link
            href="/"
            className="text-[0.85rem] font-medium text-text-light hover:text-brown transition-colors"
          >
            Home
          </Link>
          <span className="text-[0.8rem] text-text-light/50">›</span>
          <Link
            href="/produk"
            className="text-[0.85rem] font-medium text-text-light hover:text-brown transition-colors"
          >
            Produk
          </Link>
          <span className="text-[0.8rem] text-text-light/50">›</span>
          <span className="text-[0.85rem] font-medium text-text-light">
            {typeof product.category === 'object' ? (product.category as any)?.name : product.category}
          </span>
          <span className="text-[0.8rem] text-text-light/50">›</span>
          <span className="text-[0.85rem] font-semibold text-text-dark">
            {product.name}
          </span>
        </div>

        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
          <ProductGallery images={galleryImages} />
          <ProductContent
            productId={product.id}
            image={product.image}
            basePrice={product.price}
            name={product.name}
            price={formatPrice(product.price)}
            category={product.category}
            creator={product.creator}
            description={product.description}
            variantGroups={product.variantGroups || []}
            benefits={product.benefits}
            shareText={product.shareText}
            socialPlatforms={product.socialPlatforms}
          />
        </div>

        {/* Story Banner */}
        <div className="bg-cream p-8 md:p-[80px_72px] mb-20 rounded-[24px] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="font-serif text-[2.2rem] font-bold text-text-dark mb-5 leading-[1.2]">
              &quot;{product.makerQuote || "Karya ini adalah perwujudan ketekunan dan harapan."}&quot;
            </h2>
            <p className="text-[1rem] leading-[1.8] text-text-mid font-serif italic">
              - {product.creator} &middot; Kreator Tinta Tutur
            </p>
          </div>
          <div>
            <img
              src={product.makerImage || "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80&auto=format&fit=crop"}
              alt="Profil pembuat"
              className="w-full h-[360px] rounded-[20px] object-cover"
            />
          </div>
        </div>

        {/* Tabs */}
        <ProductTabs description={product.description} technicalSpecs={product.technicalSpecs} />
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-cream-dark to-transparent mx-6 md:mx-12" />

      <NewsletterStrip
        eyebrow="Dapatkan Info Terbaru"
        title={
          <>
            Kabar terbaru dan inspirasi,
            <br />
            langsung di inbox Anda.
          </>
        }
      />
    </>
  );
}
