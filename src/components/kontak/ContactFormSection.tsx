export default function ContactFormSection() {
  return (
    <section className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 md:gap-[80px]">
        {/* Contact Info */}
        <div>
          <span className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-sage mb-3 block">
            Informasi Kontak
          </span>
          <h2 className="font-serif text-[2.4rem] font-bold tracking-[-0.02em] text-text-dark leading-[1.2] mb-6">
            Mari Terhubung
          </h2>
          <p className="text-[0.95rem] font-light text-text-mid leading-[1.85] mb-10">
            Punya pertanyaan mengenai produk, pemesanan, atau ingin berkolaborasi? Jangan ragu untuk menghubungi kami. Tim kami akan merespons secepat mungkin.
          </p>
          <div className="flex flex-col gap-8">
            <div className="flex gap-5">
              <div className="w-[52px] h-[52px] shrink-0 rounded-[16px] bg-[rgba(107,123,94,0.12)] text-sage flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <span className="block font-serif text-[1.1rem] font-bold text-text-dark mb-1">
                  Kunjungi Kami
                </span>
                <p className="text-[0.87rem] font-light text-text-mid leading-[1.6]">
                  Jl. Kreatif Inklusif No. 12,<br />Kuningan, Jakarta Selatan 12950<br />(Dengan perjanjian)
                </p>
              </div>
            </div>

            <div className="flex gap-5">
              <div className="w-[52px] h-[52px] shrink-0 rounded-[16px] bg-[rgba(107,123,94,0.12)] text-sage flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <span className="block font-serif text-[1.1rem] font-bold text-text-dark mb-1">
                  Telepon & WhatsApp
                </span>
                <p className="text-[0.87rem] font-light text-text-mid leading-[1.6]">
                  +62 811 2345 6789<br />Senin – Jumat, 09:00 - 17:00
                </p>
              </div>
            </div>

            <div className="flex gap-5">
              <div className="w-[52px] h-[52px] shrink-0 rounded-[16px] bg-[rgba(107,123,94,0.12)] text-sage flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div>
                <span className="block font-serif text-[1.1rem] font-bold text-text-dark mb-1">
                  Email Kami
                </span>
                <p className="text-[0.87rem] font-light text-text-mid leading-[1.6]">
                  halo@tintatutur.id<br />Bantuan respons 24 jam
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-cream rounded-[28px] p-8 md:p-12 shadow-[0_12px_40px_rgba(92,61,46,0.06)] border border-cream-dark">
          <h3 className="font-serif text-[1.6rem] font-bold tracking-[-0.01em] text-text-dark mb-2">
            Kirim Pesan
          </h3>
          <p className="text-[0.87rem] font-light text-text-mid mb-8">
            Isi formulir di bawah ini dan kami akan membalas via email.
          </p>
          <form className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[0.8rem] font-semibold tracking-[0.04em] text-text-dark uppercase">Nama Lengkap</label>
                <input type="text" placeholder="Budi Santoso" className="bg-white border-[1.5px] border-cream-dark rounded-[14px] px-[18px] py-3.5 text-[0.9rem] text-text-dark outline-none transition-colors focus:border-brown-light" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[0.8rem] font-semibold tracking-[0.04em] text-text-dark uppercase">Email</label>
                <input type="email" placeholder="budi@example.com" className="bg-white border-[1.5px] border-cream-dark rounded-[14px] px-[18px] py-3.5 text-[0.9rem] text-text-dark outline-none transition-colors focus:border-brown-light" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[0.8rem] font-semibold tracking-[0.04em] text-text-dark uppercase">Subjek Keperluan</label>
              <div className="relative">
                <select className="w-full bg-white border-[1.5px] border-cream-dark rounded-[14px] pl-[18px] pr-10 py-3.5 text-[0.9rem] text-text-dark outline-none transition-colors appearance-none cursor-pointer focus:border-brown-light">
                  <option>Informasi Produk</option>
                  <option>Lacak Pesanan</option>
                  <option>Kerja Sama / Kolaborasi</option>
                  <option>Lainnya</option>
                </select>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="absolute right-[18px] top-1/2 -translate-y-1/2 w-4 h-4 text-text-light pointer-events-none">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[0.8rem] font-semibold tracking-[0.04em] text-text-dark uppercase">Pesan</label>
              <textarea rows={5} placeholder="Tulis pesan atau pertanyaan kamu di sini..." className="bg-white border-[1.5px] border-cream-dark rounded-[14px] px-[18px] py-3.5 text-[0.9rem] text-text-dark outline-none transition-colors resize-y focus:border-brown-light"></textarea>
            </div>
            <button type="button" className="inline-block bg-brown text-cream py-4 px-[38px] rounded-full text-[0.95rem] font-semibold tracking-[0.04em] transition-all hover:bg-brown-mid hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(92,61,46,0.25)] w-full sm:w-auto self-start mt-2">
              Kirim Pesan Sekarang
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
