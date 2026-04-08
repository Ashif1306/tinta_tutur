import Link from "next/link";
import React from "react";

export default function FeaturedStorySection() {
  return (
    <section className="bg-cream py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 md:gap-[72px] items-center">
        <div className="relative rounded-3xl overflow-hidden h-auto md:h-[560px]">
          <img
            src="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=800&q=85&auto=format&fit=crop"
            alt="Rina - Pembuat Tas Rajut"
            className="w-full h-full object-cover object-[center_top]"
          />
          <span className="absolute top-5 left-5 bg-[rgba(250,247,242,0.9)] backdrop-blur-[8px] px-3.5 py-1.5 rounded-full text-[0.7rem] font-semibold tracking-[0.15em] uppercase text-brown">
            Kisah Pilihan
          </span>
        </div>
        <div>
          <span className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-sage mb-3 block">
            Cerita Unggulan
          </span>
          <span className="font-serif text-[6rem] leading-[0.6] text-sage-light mb-4 block opacity-50">
            "
          </span>
          <h2 className="font-serif text-[2.8rem] font-bold tracking-[-0.02em] text-text-dark leading-[1.15] mb-6">
            Jari-Jari Kecil,<br />Karya yang Besar
          </h2>
          <p className="text-[0.95rem] font-light text-text-mid leading-[1.85] mb-9">
            Rina adalah penyandang tunagrahita ringan yang menemukan kecintaannya pada rajutan sejak dibimbing oleh pendamping di pusat pelatihan. Setiap tas rajut warna-warni yang ia buat bukan sekadar produk — melainkan bukti bahwa keterbatasan bukan penghalang untuk berkarya. Melalui Tinta Tutur, cerita Rina sampai ke hati para pembeli yang kini menghargai setiap simpul rajutannya.
          </p>
          <div className="flex items-center gap-3.5 mb-9">
            <img
              src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80&auto=format&fit=crop"
              alt="Rina"
              className="w-12 h-12 rounded-full object-cover border-2 border-cream-dark"
            />
            <div>
              <span className="block font-semibold text-[0.9rem] text-text-dark">
                Rina
              </span>
              <span className="text-[0.78rem] text-text-light">
                Pembuat Tas Rajut · Bandung
              </span>
            </div>
          </div>
          <Link
            href="#"
            className="inline-flex items-center gap-2.5 bg-brown text-cream py-3.5 px-8 rounded-full text-[0.87rem] font-semibold tracking-[0.03em] transition-all hover:bg-brown-mid hover:-translate-y-[1px]"
          >
            Baca Cerita Lengkap
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-4 h-4"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
