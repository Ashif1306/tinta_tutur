export default function TimelineSection() {
  const years = [
    {
      year: "2023",
      title: "Ide Awal Lahir",
      text: "Berawal dari keprihatinan terhadap minimnya akses pasar bagi produk karya penyandang tunagrahita, tim kami mulai merancang konsep social commerce berbasis storytelling.",
    },
    {
      year: "2024",
      title: "Riset & Pengembangan",
      text: "Melakukan riset mendalam ke berbagai lembaga dan komunitas tunagrahita, mengumpulkan cerita, dan membangun prototipe platform pertama.",
    },
    {
      year: "2025",
      title: "Peluncuran Platform",
      text: "Tinta Tutur resmi diluncurkan dengan koleksi awal dari 50+ pengrajin di 5 provinsi. Setiap produk hadir dengan cerita autentik pembuatnya.",
    },
    {
      year: "2026",
      title: "Ekspansi & Kolaborasi",
      text: "Memperluas jangkauan ke 12 provinsi, menjalin kemitraan dengan berbagai organisasi sosial, dan terus mengembangkan fitur storytelling interaktif.",
    },
  ];

  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="text-center mb-16">
          <span className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-sage mb-3 block">
            Jejak Langkah
          </span>
          <h2 className="font-serif text-[2.4rem] font-bold tracking-[-0.02em] text-text-dark leading-[1.2]">
            Perjalanan Kami
          </h2>
        </div>

        <div className="relative max-w-[820px] mx-auto">
          {/* Vertical line hidden on mobile, visible on md+ */}
          <div className="absolute top-0 bottom-0 left-4 md:left-1/2 md:-translate-x-1/2 w-[2px] bg-gradient-to-b from-sage-light to-cream-dark" />

          {years.map((item, index) => (
            <div
              key={item.year}
              className={`relative flex items-start mb-12 last:mb-0 ${
                index % 2 === 0
                  ? "flex-col md:flex-row pl-12 md:pl-0"
                  : "flex-col md:flex-row-reverse pl-12 md:pl-0"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-[7px] md:left-1/2 md:-translate-x-1/2 top-1.5 w-[18px] h-[18px] bg-sage border-[3px] border-cream rounded-full z-10 shadow-[0_0_0_4px_rgba(107,123,94,0.15)]" />

              {/* Content box */}
              <div className="w-full md:w-[calc(50%-40px)] bg-warm-white rounded-[18px] px-7 py-7 pb-6 shadow-[0_4px_20px_rgba(92,61,46,0.06)]">
                <p className="font-serif text-[1.5rem] font-bold text-brown mb-1.5">
                  {item.year}
                </p>
                <h3 className="font-serif text-[1.05rem] font-semibold text-text-dark mb-2 leading-[1.3]">
                  {item.title}
                </h3>
                <p className="text-[0.85rem] font-light text-text-mid leading-[1.7]">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
