import Link from "next/link";
import { useSettings } from "@/contexts/SettingsContext";

export default function Footer() {
  const { settings } = useSettings();
  return (
    <footer className="bg-text-dark text-white/75 pt-16 md:pt-[72px]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1.4fr] gap-10 md:gap-14 pb-10 md:pb-14 border-b border-white/10">
        {/* Brand */}
        <div>
          {settings?.logo ? (
            <img 
              src={settings.logo} 
              alt={settings.siteName || "Logo"} 
              className="h-12 max-h-14 max-w-[240px] w-auto object-contain mb-6 drop-shadow-sm" 
            />
          ) : (
            <span className="font-serif text-[1.3rem] font-bold tracking-[0.08em] text-cream uppercase block mb-4">
              {settings?.siteName || "Tinta Tutur"}
            </span>
          )}
          <p className="text-[0.85rem] leading-[1.75] text-white/50 mb-6 font-light">
            {settings?.description || "Platform social commerce berbasis storytelling digital untuk kurasi, branding, dan penjualan produk karya penyandang tunagrahita."}
          </p>
          <div className="flex gap-[14px]">
            {/* Instagram */}
            <Link
              href="#"
              className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center transition-all hover:border-white/60 hover:bg-white/[0.08]"
            >
              <svg
                className="w-[15px] h-[15px] text-white/65"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </Link>
            {/* Facebook */}
            <Link
              href="#"
              className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center transition-all hover:border-white/60 hover:bg-white/[0.08]"
            >
              <svg
                className="w-[15px] h-[15px] text-white/65"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </Link>
            {/* Email */}
            <Link
              href="#"
              className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center transition-all hover:border-white/60 hover:bg-white/[0.08]"
            >
              <svg
                className="w-[15px] h-[15px] text-white/65"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Navigasi */}
        <div>
          <span className="text-[0.75rem] font-semibold tracking-[0.18em] uppercase text-white/40 block mb-5">
            Navigasi
          </span>
          <ul className="flex flex-col gap-[11px]">
            <li>
              <Link
                href="/tentang"
                className="text-[0.87rem] text-white/55 font-light transition-colors hover:text-white/90"
              >
                Tentang Kami
              </Link>
            </li>
            <li>
              <Link
                href="/produk"
                className="text-[0.87rem] text-white/55 font-light transition-colors hover:text-white/90"
              >
                Produk
              </Link>
            </li>
            <li>
              <Link
                href="/cerita"
                className="text-[0.87rem] text-white/55 font-light transition-colors hover:text-white/90"
              >
                Cerita Pengrajin
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-[0.87rem] text-white/55 font-light transition-colors hover:text-white/90"
              >
                Program Mitra
              </Link>
            </li>
            <li>
              <Link
                href="/kontak"
                className="text-[0.87rem] text-white/55 font-light transition-colors hover:text-white/90"
              >
                Kontak
              </Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <span className="text-[0.75rem] font-semibold tracking-[0.18em] uppercase text-white/40 block mb-5">
            Support
          </span>
          <ul className="flex flex-col gap-[11px]">
            <li>
              <Link
                href="#"
                className="text-[0.87rem] text-white/55 font-light transition-colors hover:text-white/90"
              >
                FAQ
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-[0.87rem] text-white/55 font-light transition-colors hover:text-white/90"
              >
                Cara Pemesanan
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-[0.87rem] text-white/55 font-light transition-colors hover:text-white/90"
              >
                Pengiriman
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-[0.87rem] text-white/55 font-light transition-colors hover:text-white/90"
              >
                Kebijakan Privasi
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-[0.87rem] text-white/55 font-light transition-colors hover:text-white/90"
              >
                Syarat &amp; Ketentuan
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <span className="text-[0.75rem] font-semibold tracking-[0.18em] uppercase text-white/40 block mb-5">
            Ikuti Cerita Kami
          </span>
          <div className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Email kamu"
              className="bg-white/[0.07] border border-white/[0.14] rounded-full py-3 px-5 text-white text-[0.84rem] font-sans outline-none transition-colors placeholder:text-white/30 focus:border-white/35"
            />
            <button className="bg-sage text-white border-none rounded-full py-3 px-6 text-[0.84rem] font-semibold font-sans cursor-pointer tracking-[0.04em] transition-colors hover:bg-sage-light">
              Subscribe
            </button>
          </div>
          <div className="mt-5">
            <span className="text-[0.7rem] font-medium tracking-[0.12em] uppercase text-white/30 block mb-[10px]">
              Metode Pembayaran
            </span>
            <div className="flex gap-2 flex-wrap">
              {["BCA", "BNI", "GoPay", "OVO", "DANA", "QRIS"].map((pm) => (
                <span
                  key={pm}
                  className="bg-white/[0.08] border border-white/[0.12] rounded-lg px-[10px] py-[5px] text-[0.68rem] font-semibold text-white/50 tracking-[0.04em]"
                >
                  {pm}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <p className="text-[0.78rem] text-white/30 font-light">
          © 2026 {settings?.siteName || "Tinta Tutur"}. Semua hak cipta dilindungi.
        </p>
        <ul className="flex gap-6 list-none">
          <li>
            <Link
              href="#"
              className="text-[0.78rem] text-white/30 font-light transition-colors hover:text-white/65"
            >
              Kebijakan Privasi
            </Link>
          </li>
          <li>
            <Link
              href="#"
              className="text-[0.78rem] text-white/30 font-light transition-colors hover:text-white/65"
            >
              Syarat &amp; Ketentuan
            </Link>
          </li>
          <li>
            <Link
              href="#"
              className="text-[0.78rem] text-white/30 font-light transition-colors hover:text-white/65"
            >
              Cookie Policy
            </Link>
          </li>
        </ul>
      </div>
      </div>
    </footer>
  );
}
