export default function FaqSection() {
  return (
    <section className="bg-cream py-24">
      {/* We add an internal max-w box just for the FAQ container to center it neatly slightly narrower than 7xl */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex justify-center">
        <div className="w-full max-w-[860px]">
          <div className="text-center mb-16">
            <span className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-sage mb-3 block">
              Bantuan Cepat
            </span>
            <h2 className="font-serif text-[2.4rem] font-bold tracking-[-0.02em] text-text-dark leading-[1.2]">
              Yang Sering Ditanyakan
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            <details className="bg-warm-white rounded-[20px] shadow-[0_4px_16px_rgba(92,61,46,0.03)] group transition-all duration-300 open:shadow-[0_8px_24px_rgba(92,61,46,0.06)] border border-cream-dark">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden !outline-none text-[1.05rem] font-semibold text-text-dark select-none">
                Bagaimana cara memastikan kualitas produk?
                <span className="w-8 h-8 rounded-full bg-cream flex items-center justify-center shrink-0 transition-transform duration-300 group-open:rotate-45 ml-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[14px]">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </span>
              </summary>
              <div className="px-6 pb-6 pt-0 text-[0.9rem] font-light text-text-mid leading-[1.75]">
                Setiap karya yang masuk ke Tinta Tutur telah melewati proses kurasi ketat. Kami bekerja sama mendampingi langsung para pengrajin tunagrahita untuk memastikan bahan, kerapian, dan kualitas akhir memenuhi standar pasar sebelum ditampilkan.
              </div>
            </details>

            <details className="bg-warm-white rounded-[20px] shadow-[0_4px_16px_rgba(92,61,46,0.03)] group transition-all duration-300 open:shadow-[0_8px_24px_rgba(92,61,46,0.06)] border border-cream-dark">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden !outline-none text-[1.05rem] font-semibold text-text-dark select-none">
                Berapa lama waktu pengiriman paket?
                <span className="w-8 h-8 rounded-full bg-cream flex items-center justify-center shrink-0 transition-transform duration-300 group-open:rotate-45 ml-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[14px]">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </span>
              </summary>
              <div className="px-6 pb-6 pt-0 text-[0.9rem] font-light text-text-mid leading-[1.75]">
                Pesanan reguler memakan waktu 2-4 hari kerja tergantung lokasi pengiriman. Karena beberapa produk dibuat secara handmade (pra-pesan), mungkin ada tambahan waktu produksi 3-5 hari yang selalu kami cantumkan jelas di halaman produk.
              </div>
            </details>

            <details className="bg-warm-white rounded-[20px] shadow-[0_4px_16px_rgba(92,61,46,0.03)] group transition-all duration-300 open:shadow-[0_8px_24px_rgba(92,61,46,0.06)] border border-cream-dark">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden !outline-none text-[1.05rem] font-semibold text-text-dark select-none">
                Apakah bisa pesan dalam jumlah banyak/grosir?
                <span className="w-8 h-8 rounded-full bg-cream flex items-center justify-center shrink-0 transition-transform duration-300 group-open:rotate-45 ml-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[14px]">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </span>
              </summary>
              <div className="px-6 pb-6 pt-0 text-[0.9rem] font-light text-text-mid leading-[1.75]">
                Tentu bisa! Kami sangat menyambut kerja sama B2B, pemesanan suvenir pernikahan, atau acara kantor. Silakan gunakan formulir kontak di atas dan pilih subjek "Kerja Sama / Kolaborasi" untuk berdiskusi dengan tim kami.
              </div>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
