import React, { Suspense } from "react";
import LoginForm from "@/components/auth/LoginForm";

export const metadata = {
  title: "Login – Tinta Tutur",
};

export default function LoginPage() {
  return (
    <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 min-h-screen pt-[68px] bg-warm-white text-text-dark">
      {/* ── LEFT: Visual / Storytelling Panel ── */}
      <div className="relative overflow-hidden min-h-[calc(100vh-68px)] hidden lg:block">
        <img
          className="absolute inset-0 w-full h-full object-cover object-[center_25%] brightness-[0.72] saturate-[1.08]"
          src="https://images.unsplash.com/photo-1493106819501-66d381c466f1?w=1200&q=85&auto=format&fit=crop"
          alt="Pengrajin merajut cerita"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(30,15,5,0.55)] via-[rgba(92,61,46,0.38)] to-[rgba(107,123,94,0.32)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,transparent_40%,rgba(10,5,2,0.4)_100%)]" />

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
              Selamat Datang Kembali
            </span>
            <h2 className="font-serif text-[3.2rem] font-bold leading-[1.1] tracking-[-0.02em] text-white mb-5 [text-shadow:0_2px_24px_rgba(0,0,0,0.25)]">
              Karya menunggu,<br />cerita berlanjut.
            </h2>
            <p className="text-[0.92rem] font-light leading-[1.75] text-white/70 max-w-[380px]">
              Masuk dan temukan kembali produk-produk yang membawa
              kisah nyata dari tangan pengrajin Nusantara.
            </p>
          </div>

          {/* Bottom creator card + stats */}
          <div>
            <div className="bg-white/10 backdrop-blur-[14px] border border-white/20 rounded-[18px] p-5 px-6 flex items-center gap-4">
              <img
                className="w-[52px] h-[52px] rounded-full object-cover object-top border-2 border-white/30 shrink-0"
                src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&q=80&auto=format&fit=crop&crop=faces"
                alt="Sri Maria"
              />
              <div className="flex-1">
                <span className="font-semibold text-[0.9rem] text-white block mb-0.5">Sri Maria</span>
                <span className="text-[0.76rem] text-white/60 block mb-2">Penenun Sumba · NTT</span>
                <p className="font-serif text-[0.82rem] italic text-white/75 leading-[1.55]">
                  "Setiap helai yang saya tenun adalah bagian dari jiwa saya."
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
                <span className="font-serif text-[1.6rem] font-bold text-white block leading-none mb-1.5">28+</span>
                <span className="text-[0.72rem] font-normal text-white/50 tracking-[0.06em]">Provinsi</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── RIGHT: Form Panel ── */}
      <div className="bg-warm-white flex flex-col items-center justify-center p-8 md:p-[60px_80px] relative w-full h-full min-h-[calc(100vh-68px)] lg:min-h-auto">
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(92,61,46,0.045)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
        
        <div className="w-full max-w-[400px] relative z-10">
          <Suspense fallback={<div className="w-full h-20 bg-cream-dark animate-pulse rounded-xl" />}>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
