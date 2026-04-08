export default function VisiMisiSection() {
  return (
    <section className="py-24 bg-cream cursor-default">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="text-center mb-16">
          <span className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-sage mb-3 block">
            Arah Langkah Kami
          </span>
          <h2 className="font-serif text-[2.4rem] font-bold tracking-[-0.02em] text-text-dark leading-[1.2]">
            Visi & Misi
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Visi */}
          <div className="bg-warm-white rounded-[24px] p-10 md:p-12 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(92,61,46,0.1)] group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sage to-sage-light" />
            <div className="w-14 h-14 rounded-2xl bg-[rgba(107,123,94,0.12)] flex items-center justify-center text-[1.5rem] mb-6">
              🌿
            </div>
            <h3 className="font-serif text-[1.6rem] font-bold text-text-dark tracking-[-0.01em] mb-4">
              Visi Kami
            </h3>
            <p className="text-[0.93rem] font-light text-text-mid leading-[1.85]">
              Menjadi platform ekonomi kreatif inklusif terdepan yang memberdayakan penyandang tunagrahita melalui kurasi produk berbasis storytelling, sehingga tercipta ekosistem yang adil, bermartabat, dan berkelanjutan bagi seluruh pemangku kepentingan.
            </p>
          </div>

          {/* Misi */}
          <div className="bg-warm-white rounded-[24px] p-10 md:p-12 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(92,61,46,0.1)] group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold to-brown-light" />
            <div className="w-14 h-14 rounded-2xl bg-[rgba(196,154,90,0.12)] flex items-center justify-center text-[1.5rem] mb-6">
              🎯
            </div>
            <h3 className="font-serif text-[1.6rem] font-bold text-text-dark tracking-[-0.01em] mb-4">
              Misi Kami
            </h3>
            <p className="text-[0.93rem] font-light text-text-mid leading-[1.85] mb-4">
              Langkah-langkah konkret untuk mewujudkan visi kami:
            </p>
            <ul className="flex flex-col gap-3.5">
              {[
                "Memperluas akses pasar bagi produk karya penyandang tunagrahita",
                "Mendorong kemandirian ekonomi melalui pendekatan digital",
                "Meningkatkan daya tarik produk melalui narasi cerita autentik",
                "Membangun ekosistem ekonomi kreatif yang inklusif dan berkelanjutan",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-[0.9rem] font-normal text-text-mid leading-[1.6]">
                  <span className="w-[22px] h-[22px] flex items-center justify-center shrink-0 mt-[1px] rounded-full bg-[rgba(107,123,94,0.12)] text-[12px]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#6B7B5E" strokeWidth="3" className="w-3 h-3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
