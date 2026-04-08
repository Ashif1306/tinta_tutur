import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import StorySection from "@/components/home/StorySection";
import BannerSection from "@/components/home/BannerSection";
import ValuesSection from "@/components/home/ValuesSection";
import TestimonialSection from "@/components/home/TestimonialSection";
import SectionDivider from "@/components/ui/SectionDivider";
import ProductCard from "@/components/ui/ProductCard";
import { dummyProducts } from "@/data/products";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  // Fetch CMS Config
  const cmsConfig = await prisma.cmsConfig.findUnique({
    where: { key: "home_data" },
  });

  const cmsData = (cmsConfig?.value as any) || {};

  // Fetch best sellers from database
  const dbBestsellers = await prisma.product.findMany({
    where: { isBestseller: true },
    take: 4,
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });
  const bestsellers = dbBestsellers.map((p) => ({ 
    ...p, 
    imageUrl: p.image,
    category: p.category?.name || "Uncategorized",
  })) as any[];

  return (
    <>
      {/* ═══ HERO ═══ */}
      <HeroSection slides={cmsData.hero} />

      {/* ═══ CATEGORY ═══ */}
      <CategorySection />

      <SectionDivider />

      {/* ═══ FEATURED STORY ═══ */}
      <StorySection featuredStoryId={cmsData.featuredStoryId} />

      <SectionDivider />

      {/* ═══ BESTSELLER ═══ */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-sage mb-3 block">
                Produk Terlaris Minggu Ini
              </span>
              <h2 className="font-serif text-[2.4rem] font-bold tracking-[-0.02em] text-text-dark leading-[1.2]">
                Pilihan Terbaik
              </h2>
            </div>
            <Link
              href="/produk"
              className="text-[0.82rem] font-medium text-brown-light border-b border-brown-light pb-[2px] tracking-[0.02em] hover:text-brown transition-colors"
            >
              Lihat Semua Produk
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ EMOTIONAL BANNER ═══ */}
      <BannerSection />

      {/* Spacer */}
      <div className="h-12" />

      {/* ═══ VALUES / ABOUT US ═══ */}
      <ValuesSection data={cmsData.about} />

      {/* ═══ TESTIMONIAL ═══ */}
      <TestimonialSection />
    </>
  );
}

