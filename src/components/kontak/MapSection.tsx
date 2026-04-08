export default function MapSection() {
  return (
    <section className="bg-warm-white pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="w-full h-[400px] bg-cream-dark rounded-[24px] overflow-hidden relative">
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80&auto=format&fit=crop"
            alt="Peta Lokasi"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-4 pr-5 rounded-[16px] shadow-[0_12px_32px_rgba(0,0,0,0.12)] flex items-center gap-3.5 border border-cream-dark">
            <div className="w-10 h-10 rounded-full bg-[rgba(107,123,94,0.12)] text-sage flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
            </div>
            <div>
              <span className="block font-semibold text-[0.85rem] text-text-dark">
                Kantor Tinta Tutur
              </span>
              <span className="text-[0.75rem] text-text-light">
                Jakarta Selatan
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
