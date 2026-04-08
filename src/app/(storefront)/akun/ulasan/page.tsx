"use client";

import AccountLayout from "@/components/account/AccountLayout";
import Link from "next/link";

export default function AkunUlasanPage() {
  return (
    <AccountLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-cream-dark">
        <div>
          <h1 className="font-serif text-[1.8rem] font-bold text-text-dark">
            Ulasan Saya
          </h1>
          <p className="text-[0.87rem] text-text-light font-light mt-1">
            Riwayat ulasan yang telah kamu berikan untuk mendukung pengrajin.
          </p>
        </div>
      </div>

      <div className="bg-cream rounded-[24px] p-8 md:p-14 text-center">
        <div className="w-20 h-20 bg-warm-white border border-cream-dark rounded-full flex items-center justify-center mx-auto mb-5">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10 text-text-light/50">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        </div>
        <h3 className="font-serif text-[1.2rem] font-bold text-text-dark mb-2">Belum Ada Ulasan</h3>
        <p className="text-[0.9rem] text-text-light max-w-sm mx-auto mb-6">
          Kamu belum memberikan ulasan pada produk manapun. Beri ulasan dari pesananmu yang sudah selesai.
        </p>
        <Link href="/akun/pesanan" className="inline-flex items-center gap-2 bg-brown text-cream px-6 py-2.5 rounded-full text-[0.82rem] font-semibold tracking-[0.03em] hover:bg-brown-mid transition-all">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          Lihat Pesanan
        </Link>
      </div>

    </AccountLayout>
  );
}
