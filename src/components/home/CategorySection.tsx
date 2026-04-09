import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function CategorySection() {
  // Fetch live categories from the database instead of hardcoded
  let categories = [];
  try {
    // Using (prisma as any) to bypass stale type-gen issues if any
    categories = await (prisma as any).category.findMany({
      include: {
        _count: {
          select: { products: true }
        }
      },
      orderBy: { createdAt: 'asc' }
    });
  } catch(e) {
    console.error("Failed to load categories on homepage", e);
  }

  // Fallback to basic state if DB is entirely empty (so UI doesn't break)
  if (categories.length === 0) {
     return (
       <section className="py-24 bg-warm-white">
         <div className="max-w-7xl mx-auto px-6 md:px-12 w-full text-center">
            <h2 className="font-serif text-[1.8rem] font-bold text-text-dark">Belum ada Kategori tersedia di Database.</h2>
            <p className="text-[#9E8070] mt-2">Masuk ke Admin Panel lalu lakukan injeksi data awal.</p>
         </div>
       </section>
     )
  }

  return (
    <section className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
      {/* Header */}
      <div className="flex items-end justify-between mb-12">
        <div>
          <span className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-sage mb-3 block">
            Pilih Berdasarkan Kategori
          </span>
          <h2 className="font-serif text-[2.4rem] font-bold tracking-[-0.02em] text-text-dark leading-[1.2]">
            Temukan Karya
            <br />
            Lokal Nusantara
          </h2>
        </div>
        <Link
          href="#"
          className="text-[0.82rem] font-medium text-brown-light border-b border-brown-light pb-[2px] tracking-[0.02em] hover:text-brown transition-colors"
        >
          Lihat Semua Kategori
        </Link>
      </div>

      {/* Balanced Grid for 1-4 Items */}
      <div className={`grid gap-4 md:gap-5 h-auto auto-rows-[220px] md:auto-rows-auto md:h-[420px] mx-auto ${
        categories.length === 1 ? 'grid-cols-1 md:max-w-xl' :
        categories.length === 2 ? 'grid-cols-1 sm:grid-cols-2 md:max-w-4xl' :
        categories.length === 3 ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 md:max-w-6xl' :
        'grid-cols-1 sm:grid-cols-2 md:grid-cols-4 w-full'
      }`}>
        {categories.slice(0, 4).map((cat: any) => (
          <Link
            key={cat.id}
            href={`/produk?category=${cat.id}`}
            className="relative rounded-[20px] overflow-hidden cursor-pointer group"
          >
            <img
              src={cat.imageUrl}
              alt={cat.name}
              className="w-full h-full object-cover transition-transform duration-500 ease-out brightness-[0.82] saturate-[1.05] group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(30,15,5,0.72)] to-transparent to-[55%]" />
            <div className="absolute bottom-0 left-0 p-6 pb-5">
              <span className="font-serif text-[1.4rem] font-bold text-white block mb-1">
                {cat.name}
              </span>
              <span className="text-[0.78rem] font-normal text-white/65 tracking-[0.04em]">
                {cat._count.products} produk
              </span>
            </div>
          </Link>
        ))}
      </div>
      </div>
    </section>
  );
}
