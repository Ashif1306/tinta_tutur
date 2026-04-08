import RegisterForm from "@/components/auth/RegisterForm";

export const metadata = {
  title: "Daftar Akun – Tinta Tutur",
  description: "Bergabung dengan komunitas Tinta Tutur dan temukan karya pengrajin Nusantara.",
};

export default function DaftarPage() {
  return (
    <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 min-h-screen pt-[68px] bg-warm-white text-text-dark">
      {/* ── LEFT: Visual / Storytelling Panel ── */}
      <div className="relative overflow-hidden min-h-[calc(100vh-68px)] hidden lg:block">
        <img
          className="absolute inset-0 w-full h-full object-cover object-[center_30%] brightness-[0.7] saturate-[1.1]"
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=85&auto=format&fit=crop"
          alt="Pengrajin membuat karya"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(15,30,10,0.55)] via-[rgba(61,92,46,0.4)] to-[rgba(92,61,46,0.35)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,transparent_40%,rgba(5,10,2,0.45)_100%)]" />

        <div className="relative z-10 h-full flex flex-col justify-between p-[52px_56px_52px]">
          {/* Top logo mark */}
          <div>
            <div className="inline-flex items-center gap-2.5">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="1.8">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
              <span className="font-serif text-[1rem] font-bold tracking-[0.1em] text-white/85 uppercase">
                Tinta Tutur
              </span>
            </div>
          </div>

          {/* Center editorial quote */}
          <div className="flex-1 flex flex-col justify-center text-left py-12">
            <span className="text-[0.68rem] font-semibold tracking-[0.22em] uppercase text-white/50 mb-5 block">
              Bergabunglah Bersama Kami
            </span>
            <h2 className="font-serif text-[3.2rem] font-bold leading-[1.1] tracking-[-0.02em] text-white mb-5 [text-shadow:0_2px_24px_rgba(0,0,0,0.25)]">
              Setiap tangan<br />punya cerita.
            </h2>
            <p className="text-[0.92rem] font-light leading-[1.75] text-white/70 max-w-[380px]">
              Bergabunglah dengan ribuan pencinta karya Nusantara dan dukung kemandirian para pengrajin lokal melalui setiap pembelian.
            </p>
          </div>

          {/* Bottom creator card + stats */}
          <div>
            <div className="bg-white/10 backdrop-blur-[14px] border border-white/20 rounded-[18px] p-5 px-6 flex items-center gap-4">
              <img
                className="w-[52px] h-[52px] rounded-full object-cover object-top border-2 border-white/30 shrink-0"
                src="https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?w=120&q=80&auto=format&fit=crop&crop=faces"
                alt="Sari Wulandari"
              />
              <div className="flex-1">
                <span className="font-semibold text-[0.9rem] text-white block mb-0.5">Sari Wulandari</span>
                <span className="text-[0.76rem] text-white/60 block mb-2">Pengrajin Batik · Yogyakarta</span>
                <p className="font-serif text-[0.82rem] italic text-white/75 leading-[1.55]">
                  &ldquo;Bergabung di Tinta Tutur membuat karya saya dikenal lebih luas.&rdquo;
                </p>
              </div>
            </div>

            <div className="flex gap-8 mt-6">
              <div className="text-left">
                <span className="font-serif text-[1.6rem] font-bold text-white block leading-none mb-1.5">500+</span>
                <span className="text-[0.72rem] font-normal text-white/50 tracking-[0.06em]">Pengrajin Aktif</span>
              </div>
              <div className="text-left">
                <span className="font-serif text-[1.6rem] font-bold text-white block leading-none mb-1.5">12K</span>
                <span className="text-[0.72rem] font-normal text-white/50 tracking-[0.06em]">Karya Tersedia</span>
              </div>
              <div className="text-left">
                <span className="font-serif text-[1.6rem] font-bold text-white block leading-none mb-1.5">Gratis</span>
                <span className="text-[0.72rem] font-normal text-white/50 tracking-[0.06em]">Buat Akun</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── RIGHT: Form Panel ── */}
      <div className="bg-warm-white flex flex-col items-center justify-center p-8 md:p-[48px_80px] relative w-full h-full min-h-[calc(100vh-68px)] lg:min-h-auto overflow-y-auto">
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(92,61,46,0.045)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

        <div className="w-full max-w-[400px] relative z-10 py-8">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
