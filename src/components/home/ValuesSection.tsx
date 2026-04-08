import Link from "next/link";

interface AboutRow {
  image: string;
  title: string;
  content: string;
}

interface ValuesSectionProps {
  data?: {
    row1?: AboutRow;
    row2?: AboutRow;
  };
}

const defaults = {
  row1: {
    image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80&auto=format&fit=crop",
    title: "Keaslian yang Terjaga",
    content: "Setiap produk di Tinta Tutur melewati proses kurasi ketat. Kami memastikan bahwa setiap karya dibuat dengan tangan, menggunakan bahan lokal, dan membawa cerita autentik dari pengrajinnya langsung — bukan sekadar label \"handmade\"."
  },
  row2: {
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80&auto=format&fit=crop",
    title: "Pemberdayaan Kolektif",
    content: "Lebih dari sekadar platform jual beli, Tinta Tutur adalah ekosistem yang mempertemukan pembeli dengan pengrajin secara bermakna. Setiap transaksi berkontribusi langsung pada kesejahteraan komunitas lokal dan pelestarian budaya."
  }
};

export default function ValuesSection({ data }: ValuesSectionProps) {
  const row1 = data?.row1?.title ? data.row1 : defaults.row1;
  const row2 = data?.row2?.title ? data.row2 : defaults.row2;

  return (
    <section className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-sage mb-3 block">
            Tentang Kami
          </span>
          <h2 className="font-serif text-[2.4rem] font-bold tracking-[-0.02em] text-text-dark leading-[1.2]">
            Lebih dari Sekadar Belanja
          </h2>
        </div>

        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[72px] items-center mb-20">
          <div className="rounded-3xl overflow-hidden h-[400px]">
            <img
              src={row1.image}
              alt={row1.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="font-serif text-[5rem] font-bold text-cream-dark leading-none block -mb-2">
              01
            </span>
            <h3 className="font-serif text-[2rem] font-bold tracking-[-0.02em] text-text-dark leading-[1.2] mb-4">
              {row1.title}
            </h3>
            <p className="text-[0.93rem] leading-[1.85] text-text-mid font-light mb-6 whitespace-pre-line">
              {row1.content}
            </p>
            <ul className="flex flex-col gap-2 mb-7">
              <li className="flex items-center gap-[10px] text-[0.85rem] text-text-mid">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="text-sage flex-shrink-0"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                100% Produk Handmade
              </li>
              <li className="flex items-center gap-[10px] text-[0.85rem] text-text-mid">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="text-sage flex-shrink-0"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Dikurasi Langsung dari Pengrajin
              </li>
              <li className="flex items-center gap-[10px] text-[0.85rem] text-text-mid">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="text-sage flex-shrink-0"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Setiap Pembelian Mendukung Pengrajin
              </li>
            </ul>
            <Link
              href="/tentang"
              className="inline-flex items-center gap-2 bg-transparent border-[1.5px] border-brown-light text-brown py-[11px] px-[26px] rounded-full text-[0.83rem] font-semibold tracking-[0.03em] transition-all hover:bg-brown hover:text-cream"
            >
              Kenali Kami Lebih Dekat
            </Link>
          </div>
        </div>

        {/* Row 2 (reversed layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[72px] items-center">
          <div className="order-1 md:order-2 rounded-3xl overflow-hidden h-[400px]">
            <img
              src={row2.image}
              alt={row2.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="order-2 md:order-1">
            <span className="font-serif text-[5rem] font-bold text-cream-dark leading-none block -mb-2">
              02
            </span>
            <h3 className="font-serif text-[2rem] font-bold tracking-[-0.02em] text-text-dark leading-[1.2] mb-4">
              {row2.title}
            </h3>
            <p className="text-[0.93rem] leading-[1.85] text-text-mid font-light mb-6 whitespace-pre-line">
              {row2.content}
            </p>
            <Link
              href="/tentang"
              className="inline-flex items-center gap-2 bg-transparent border-[1.5px] border-brown-light text-brown py-[11px] px-[26px] rounded-full text-[0.83rem] font-semibold tracking-[0.03em] transition-all hover:bg-brown hover:text-cream"
            >
              Mengenal Program Kami →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
