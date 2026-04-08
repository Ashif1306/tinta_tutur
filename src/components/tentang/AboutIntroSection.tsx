export default function AboutIntroSection() {
  return (
    <section className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-[72px] items-center">
        {/* Image wrap with decorative accent */}
        <div className="relative rounded-3xl overflow-hidden h-[480px]">
          <img
            src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=85&auto=format&fit=crop"
            alt="Pengrajin sedang berkarya"
            className="w-full h-full object-cover relative z-10"
          />
          {/* Decorative accent mapped to original CSS ::after logic */}
          <div className="absolute -bottom-3 -right-3 w-[140px] h-[140px] border-[3px] border-sage-light rounded-[20px] opacity-30 z-0 hidden md:block" />
        </div>
        {/* Content */}
        <div>
          <span className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-sage mb-3 block">
            Siapa Kami
          </span>
          <h2 className="font-serif text-[2.8rem] font-bold tracking-[-0.02em] text-text-dark leading-[1.15] mb-6">
            Mengangkat Karya,<br />Merangkul Cerita
          </h2>
          <p className="text-[0.95rem] font-light text-text-mid leading-[1.85] mb-5">
            <strong>Tinta Tutur</strong> adalah platform social commerce berbasis storytelling digital yang dirancang untuk membantu kurasi, branding, dan penjualan produk karya penyandang tunagrahita. Kami percaya bahwa setiap karya memiliki cerita yang layak didengar dan dihargai.
          </p>
          <p className="text-[0.95rem] font-light text-text-mid leading-[1.85] mb-5">
            Platform ini bukan sekadar media transaksi — kami membangun kedekatan emosional antara produk dan konsumen melalui pendekatan storytelling, mengangkat nilai cerita, proses kreatif, dan latar belakang pembuatnya sebagai nilai tambah.
          </p>
          <div className="flex items-start gap-3.5 py-[18px] px-[22px] bg-gradient-to-br from-[rgba(107,123,94,0.08)] to-[rgba(196,154,90,0.08)] border-l-[3px] border-sage rounded-r-[14px] mb-8">
            <span className="text-[1.4rem] shrink-0 mt-0.5">✨</span>
            <p className="font-serif text-[1rem] italic font-normal text-text-mid leading-[1.6]">
              "Setiap karya bukan hanya produk — melainkan cerita tentang ketekunan, kreativitas, dan semangat yang tak terkalahkan."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
