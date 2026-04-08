import Link from "next/link";

export default function BannerSection() {
  return (
    <section className="relative h-[480px] w-full overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&q=85&auto=format&fit=crop"
        alt="Mendukung Pengrajin Lokal"
        className="w-full h-full object-cover object-[center_40%] brightness-[0.65] saturate-[1.1]"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[rgba(30,15,5,0.65)] to-[rgba(30,15,5,0.25)]" />
      <div className="absolute inset-0 max-w-7xl mx-auto w-full px-6 md:px-12 flex flex-col items-center justify-center text-center">
        <p className="text-[0.72rem] font-semibold tracking-[0.22em] uppercase text-white/60 mb-5">
          Gerakan Bersama
        </p>
        <h2 className="font-serif text-[3.4rem] font-bold tracking-[-0.02em] text-white leading-[1.1] mb-8 max-w-[620px] [text-shadow:0_2px_20px_rgba(0,0,0,0.3)]">
          Mendukung Tradisi,
          <br />
          Menumbuhkan Harapan
        </h2>
        <Link
          href="#"
          className="inline-block bg-transparent border-[1.5px] border-white/70 text-white py-[13px] px-9 rounded-full text-[0.87rem] font-semibold tracking-[0.05em] transition-all hover:bg-white/15 hover:border-white"
        >
          Belanja Sekarang
        </Link>
      </div>
    </section>
  );
}
