"use client";

import AccountLayout from "@/components/account/AccountLayout";

export default function AkunKeamananPage() {
  return (
    <AccountLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-cream-dark">
        <div>
          <h1 className="font-serif text-[1.8rem] font-bold text-text-dark">
            Keamanan Akun
          </h1>
          <p className="text-[0.87rem] text-text-light font-light mt-1">
            Ubah kata sandi dan lindungi akun Tinta Tutur Anda.
          </p>
        </div>
      </div>

      <div className="bg-cream rounded-[24px] p-8 md:p-10 mt-6 max-w-2xl">
        <h3 className="font-serif text-[1.2rem] font-bold text-text-dark mb-6">Ubah Kata Sandi</h3>
        
        <form className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-text-light">Kata Sandi Saat Ini</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="text-[0.92rem] font-medium text-text-dark bg-white border border-brown/30 outline-none px-4 py-3 rounded-xl focus:border-brown focus:ring-1 focus:ring-brown transition-all" 
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-text-light">Kata Sandi Baru</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="text-[0.92rem] font-medium text-text-dark bg-white border border-brown/30 outline-none px-4 py-3 rounded-xl focus:border-brown focus:ring-1 focus:ring-brown transition-all" 
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-text-light">Konfirmasi Kata Sandi Baru</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="text-[0.92rem] font-medium text-text-dark bg-white border border-brown/30 outline-none px-4 py-3 rounded-xl focus:border-brown focus:ring-1 focus:ring-brown transition-all" 
            />
          </div>
          
          <div className="pt-3">
            <button type="button" className="inline-flex items-center justify-center gap-2 bg-brown text-cream px-6 py-2.5 rounded-full text-[0.82rem] font-semibold tracking-[0.03em] hover:bg-brown-mid transition-all">
              Perbarui Kata Sandi
            </button>
          </div>
        </form>
      </div>

    </AccountLayout>
  );
}
