"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function GagalContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("orderId");

  return (
    <div className="max-w-[1440px] mx-auto w-full bg-warm-white min-h-screen text-text-dark font-sans pt-[68px] flex items-center justify-center px-6">
      <div className="bg-white border-[1.5px] border-cream-dark rounded-[32px] p-10 md:p-14 max-w-xl w-full text-center shadow-xl relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute w-[200px] h-[200px] rounded-full bg-[radial-gradient(circle,rgba(227,30,38,0.03)_0%,transparent_70%)] -top-20 -right-20 pointer-events-none"></div>
        
        <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-8 relative z-10">
           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-10 h-10"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </div>
        
        <div className="relative z-10">
          <h1 className="font-serif text-[2.2rem] font-bold tracking-[-0.02em] text-text-dark mb-4">
            Pembayaran Belum Berhasil
          </h1>
          <p className="text-[1.05rem] font-light text-text-mid leading-[1.75] mb-8">
            Sepertinya ada kendala saat memproses pembayaran untuk pesanan <strong className="font-semibold text-text-dark">#{orderNumber || "n/a"}</strong>. Jangan khawatir, dana kamu tidak akan terpotong jika transaksi belum selesai.
          </p>

          <div className="bg-cream/50 border border-cream-dark rounded-2xl p-6 text-left mb-10">
             <h3 className="text-[0.9rem] font-bold text-text-dark mb-3 flex items-center gap-2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                Kenapa ini bisa terjadi?
             </h3>
             <ul className="text-[0.85rem] text-text-mid font-light flex flex-col gap-2.5">
                <li className="flex gap-2"><span>•</span> Waktu pembayaran telah habis (timeout)</li>
                <li className="flex gap-2"><span>•</span> Saldo tidak mencukupi atau limit terlewati</li>
                <li className="flex gap-2"><span>•</span> Koneksi internet terputus saat proses verifikasi</li>
             </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <Link href="/pembayaran" className="block bg-brown text-cream rounded-full py-4 font-semibold transition-all hover:bg-brown-mid hover:-translate-y-0.5 shadow-md">
                Coba Bayar Lagi
             </Link>
             <Link href="/" className="block bg-white text-text-mid border-[1.5px] border-cream-dark rounded-full py-4 font-semibold transition-all hover:border-brown-light hover:text-brown">
                Kembali ke Beranda
             </Link>
          </div>
          
          <div className="mt-10 pt-8 border-t border-cream-dark">
             <p className="text-[0.85rem] text-text-light font-light">
               Butuh bantuan? Tim support kami siap membantu di <strong className="font-medium text-text-mid hover:text-brown cursor-pointer transition-colors">WhatsApp 0812-XXXX-XXXX</strong>
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GagalPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-warm-white flex items-center justify-center pt-[68px]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-brown/30 border-t-brown rounded-full animate-spin"></div>
          <p className="text-text-mid font-medium">Memuat rincian...</p>
        </div>
      </div>
    }>
      <GagalContent />
    </Suspense>
  );
}
