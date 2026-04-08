"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function KonfirmasiPage() {
  return (
    <div className="max-w-[1440px] mx-auto w-full bg-warm-white min-h-screen text-text-dark font-sans pt-[68px]">
      {/* PAGE HEADER */}
      <div className="px-6 md:px-[72px] pt-12 pb-4 bg-warm-white">
        <div className="flex items-center gap-2 mb-3.5">
          <Link href="/" className="text-[0.78rem] font-normal text-text-light hover:text-brown tracking-[0.04em]">Home</Link>
          <span className="text-cream-dark text-[0.7rem]">&rsaquo;</span>
          <Link href="/keranjang" className="text-[0.78rem] font-normal text-text-light hover:text-brown tracking-[0.04em]">Keranjang</Link>
          <span className="text-cream-dark text-[0.7rem]">&rsaquo;</span>
          <Link href="/pembayaran" className="text-[0.78rem] font-normal text-text-light hover:text-brown tracking-[0.04em]">Pembayaran</Link>
          <span className="text-cream-dark text-[0.7rem]">&rsaquo;</span>
          <span className="text-[0.78rem] font-medium text-text-dark tracking-[0.04em]">Konfirmasi</span>
        </div>
        <h1 className="font-serif text-[2.4rem] font-bold tracking-[-0.02em] text-text-dark mb-1.5">
          Konfirmasi Pesanan
        </h1>
        <span className="text-[0.9rem] text-text-light font-light">
          Pesananmu berhasil dibuat — selesaikan pembayaran sebelum batas waktu
        </span>
      </div>

      {/* CHECKOUT STEPS */}
      <div className="flex items-center gap-0 px-6 md:px-[72px] pt-8">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-[0.78rem] font-bold shrink-0 transition-all bg-sage text-white">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span className="text-[0.82rem] font-semibold text-sage">Keranjang</span>
        </div>
        <div className="flex-1 h-[1.5px] bg-sage mx-3 min-w-[48px]"></div>

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-[0.78rem] font-bold shrink-0 transition-all bg-sage text-white">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span className="text-[0.82rem] font-semibold text-sage">Pembayaran</span>
        </div>
        <div className="flex-1 h-[1.5px] bg-sage mx-3 min-w-[48px]"></div>

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-[0.78rem] font-bold shrink-0 transition-all bg-brown text-cream shadow-[0_0_0_4px_rgba(92,61,46,0.14)]">3</div>
          <span className="text-[0.82rem] font-semibold text-brown">Konfirmasi</span>
        </div>
      </div>

      {/* SUCCESS HERO BANNER border-radius: 28px, bg cream */}
      <div className="mt-10 mx-6 md:mx-[72px] bg-cream rounded-[28px] py-14 px-16 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-12 items-center relative overflow-hidden">
        {/* Decorative background circles */}
        <div className="absolute w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle,rgba(107,123,94,0.10)_0%,transparent_70%)] -top-20 -right-14 pointer-events-none"></div>
        <div className="absolute w-[240px] h-[240px] rounded-full bg-[radial-gradient(circle,rgba(196,154,90,0.08)_0%,transparent_70%)] -bottom-14 left-[40%] pointer-events-none"></div>

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#EEF5F0] border border-[#4A7C59]/20 rounded-full py-1.5 px-4 pl-2 mb-6">
            <div className="w-6 h-6 bg-[#4A7C59] rounded-full flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3 h-3 text-white"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <span className="text-[0.78rem] font-semibold text-[#4A7C59] tracking-[0.04em]">Pesanan Berhasil Dibuat</span>
          </div>

          <h2 className="font-serif text-[2.8rem] font-bold tracking-[-0.02em] text-text-dark leading-[1.12] mb-3.5">
            Terima kasih,<br />pesananmu sudah masuk!
          </h2>
          <p className="text-[0.95rem] font-light text-text-mid leading-[1.75] max-w-xl mb-8">
            Kami telah mengirim detail pesanan dan nomor Virtual Account ke email kamu.
            Selesaikan pembayaran sebelum batas waktu agar pesanan segera diproses oleh pengrajin.
          </p>

          <div className="flex flex-wrap gap-8">
            <div>
              <span className="text-[0.68rem] font-semibold tracking-[0.14em] uppercase text-text-light block mb-1">Total Bayar</span>
              <span className="font-serif text-[1rem] font-bold text-brown block">Rp 520.000</span>
            </div>
            <div>
              <span className="text-[0.68rem] font-semibold tracking-[0.14em] uppercase text-text-light block mb-1">Metode</span>
              <span className="text-[0.92rem] font-bold text-text-dark block">Transfer BCA VA</span>
            </div>
            <div>
              <span className="text-[0.68rem] font-semibold tracking-[0.14em] uppercase text-text-light block mb-1">Estimasi Tiba</span>
              <span className="text-[0.92rem] font-bold text-text-dark block">3–5 Hari Kerja</span>
            </div>
            <div>
              <span className="text-[0.68rem] font-semibold tracking-[0.14em] uppercase text-text-light block mb-1">Jumlah Item</span>
              <span className="text-[0.92rem] font-bold text-text-dark block">6 Produk</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 w-full min-w-[240px]">
          <div className="bg-warm-white border-[1.5px] border-cream-dark rounded-[20px] p-7 px-8 text-center">
            <span className="text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-text-light block mb-2.5">Nomor Pesanan</span>
            <span className="font-serif text-[1.5rem] font-bold text-brown tracking-[0.06em] block mb-4">#TT-2026-08471</span>
            <div className="h-[1px] bg-cream-dark mb-4"></div>
            <p className="text-[0.8rem] text-text-light font-light mb-1">Sabtu, 28 Maret 2026</p>
            <p className="text-[0.8rem] text-text-mid font-medium">14:32 WIB</p>
            
            <button className="flex items-center justify-center gap-1.5 mt-4 mx-auto bg-cream-dark hover:bg-brown hover:text-cream text-text-mid transition-all border-none rounded-full py-2 px-4 text-[0.78rem] font-semibold tracking-[0.03em] cursor-pointer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[13px] h-[13px]"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              Salin Nomor
            </button>
          </div>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="px-6 md:px-[72px] py-8 pb-24 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10 items-start">
        
        {/* LEFT: DETAIL CARDS */}
        <div className="flex flex-col gap-6">

          {/* ① VIRTUAL ACCOUNT */}
          <div className="bg-white border-[1.5px] border-cream-dark rounded-[24px] overflow-hidden">
            <div className="flex items-center gap-3.5 p-5 md:px-7 md:py-5 border-b border-cream-dark bg-warm-white">
              <div className="w-8 h-8 rounded-lg bg-[rgba(196,154,90,0.15)] flex items-center justify-center text-gold shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
              </div>
              <span className="font-serif text-[1.05rem] font-bold text-text-dark flex-1">Instruksi Pembayaran</span>
            </div>
            
            <div className="p-7">
              <div className="bg-gradient-to-br from-brown to-brown-mid rounded-[20px] p-7 md:p-8 text-white relative overflow-hidden">
                <div className="absolute w-[200px] h-[200px] rounded-full bg-white/5 -top-[60px] -right-[40px]"></div>
                <div className="absolute w-[120px] h-[120px] rounded-full bg-white/5 -bottom-[30px] right-[60px]"></div>
                
                <div className="relative z-10 flex items-center justify-between mb-6">
                  <span className="text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-white/60">Virtual Account</span>
                  <span className="bg-white/15 rounded-lg py-1.5 px-3.5 text-[0.82rem] font-extrabold text-white tracking-[0.04em]">BCA</span>
                </div>
                
                <span className="relative z-10 text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-white/55 block mb-2">Nomor Virtual Account</span>
                <span className="relative z-10 font-serif text-[2rem] font-bold tracking-[0.12em] text-white block mb-5">1234 5678 9012 3456</span>
                
                <div className="relative z-10 flex flex-wrap gap-2.5">
                  <button className="flex items-center gap-2 bg-white text-brown hover:bg-cream rounded-full py-2 px-4 text-[0.8rem] font-semibold tracking-[0.03em] transition-all cursor-pointer">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[14px] h-[14px]"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                    Salin Nomor VA
                  </button>
                  <button className="flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/25 text-white rounded-full py-2 px-4 text-[0.8rem] font-semibold tracking-[0.03em] transition-all cursor-pointer">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[14px] h-[14px]"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
                    Bagikan
                  </button>
                </div>
                
                <div className="relative z-10 mt-5 bg-white/10 rounded-xl py-3 px-4 flex items-center gap-2.5">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-white/70 shrink-0"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <p className="text-[0.8rem] text-white/80 font-light leading-[1.5]">
                    Batas pembayaran: <strong className="text-white font-semibold">Minggu, 29 Maret 2026 — 14:32 WIB</strong> (24 jam)
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-[0.76rem] font-bold tracking-[0.14em] uppercase text-text-light mb-3.5">Cara Pembayaran via M-Banking BCA</p>
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-[26px] h-[26px] rounded-full bg-cream-dark flex items-center justify-center text-[0.72rem] font-bold text-text-mid shrink-0 mt-[1px]">1</div>
                    <p className="text-[0.86rem] text-text-mid font-light leading-[1.6]">Buka aplikasi <strong className="font-semibold text-text-dark">BCA mobile</strong> &rarr; pilih menu <strong className="font-semibold text-text-dark">m-Transfer</strong> &rarr; <strong className="font-semibold text-text-dark">BCA Virtual Account</strong></p>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <div className="w-[26px] h-[26px] rounded-full bg-cream-dark flex items-center justify-center text-[0.72rem] font-bold text-text-mid shrink-0 mt-[1px]">2</div>
                    <p className="text-[0.86rem] text-text-mid font-light leading-[1.6]">Masukkan nomor VA <strong className="font-semibold text-text-dark">1234 5678 9012 3456</strong> &rarr; klik <strong className="font-semibold text-text-dark">Send</strong></p>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <div className="w-[26px] h-[26px] rounded-full bg-cream-dark flex items-center justify-center text-[0.72rem] font-bold text-text-mid shrink-0 mt-[1px]">3</div>
                    <p className="text-[0.86rem] text-text-mid font-light leading-[1.6]">Periksa informasi transaksi, pastikan nama dan nominal sesuai &rarr; klik <strong className="font-semibold text-text-dark">OK</strong></p>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <div className="w-[26px] h-[26px] rounded-full bg-cream-dark flex items-center justify-center text-[0.72rem] font-bold text-text-mid shrink-0 mt-[1px]">4</div>
                    <p className="text-[0.86rem] text-text-mid font-light leading-[1.6]">Masukkan PIN BCA m-Secure &rarr; transaksi selesai. Konfirmasi otomatis dikirim ke emailmu.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ② DETAIL PRODUK */}
          <div className="bg-white border-[1.5px] border-cream-dark rounded-[24px] overflow-hidden">
            <div className="flex items-center gap-3.5 p-5 md:px-7 md:py-5 border-b border-cream-dark bg-warm-white">
              <div className="w-8 h-8 rounded-lg bg-[rgba(107,123,94,0.15)] flex items-center justify-center text-sage shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              </div>
              <span className="font-serif text-[1.05rem] font-bold text-text-dark flex-1">Detail Produk (6 item)</span>
            </div>
            
            <div className="p-7">
              <div className="flex flex-col gap-0">
                
                <div className="flex gap-4 items-start py-5 border-b border-cream-dark pt-0">
                  <img src="https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=200&q=80&auto=format&fit=crop" alt="Produk" className="w-20 h-20 rounded-xl object-cover shrink-0 bg-cream-dark" />
                  <div className="flex-1">
                    <span className="font-serif text-[0.98rem] font-semibold text-text-dark block mb-1 leading-snug">Tas Rajut Pelangi</span>
                    <span className="text-[0.76rem] font-light text-text-light flex items-center gap-1.5 mb-1.5">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-2.5 h-2.5 text-sage"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                      Karya Rina · Bandung
                    </span>
                    <span className="inline-block bg-cream py-0.5 px-2.5 rounded-full text-[0.62rem] font-bold tracking-[0.08em] uppercase text-sage">Handmade</span>
                    <div className="mt-2 bg-cream rounded-[10px] py-2.5 px-3.5 font-serif italic text-[0.77rem] text-text-mid leading-[1.6]">
                      "Setiap simpul rajutan ini saya kerjakan sambil mendengarkan suara hujan di Bandung…"
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <span className="text-[0.76rem] text-text-light font-normal">× 1</span>
                    <span className="text-[0.95rem] font-bold text-text-dark">Rp 185.000</span>
                  </div>
                </div>

                <div className="flex gap-4 items-start py-5 border-b border-cream-dark">
                  <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80&auto=format&fit=crop" alt="Produk" className="w-20 h-20 rounded-xl object-cover shrink-0 bg-cream-dark" />
                  <div className="flex-1">
                    <span className="font-serif text-[0.98rem] font-semibold text-text-dark block mb-1 leading-snug">Lilin Aromaterapi Lavender</span>
                    <span className="text-[0.76rem] font-light text-text-light flex items-center gap-1.5 mb-1.5">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-2.5 h-2.5 text-sage"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                      Karya Budi · Yogyakarta
                    </span>
                    <span className="inline-block bg-cream py-0.5 px-2.5 rounded-full text-[0.62rem] font-bold tracking-[0.08em] uppercase text-sage">Aromaterapi</span>
                    <div className="mt-2 bg-cream rounded-[10px] py-2.5 px-3.5 font-serif italic text-[0.77rem] text-text-mid leading-[1.6]">
                      "Lilin ini saya buat dari lilin kedelai organik — aman untuk keluargamu…"
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <span className="text-[0.76rem] text-text-light font-normal">× 2</span>
                    <span className="text-[0.95rem] font-bold text-text-dark">Rp 150.000</span>
                  </div>
                </div>

                <div className="flex gap-4 items-start py-5 pb-0">
                  <img src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=200&q=80&auto=format&fit=crop" alt="Produk" className="w-20 h-20 rounded-xl object-cover shrink-0 bg-cream-dark" />
                  <div className="flex-1">
                    <span className="font-serif text-[0.98rem] font-semibold text-text-dark block mb-1 leading-snug">Gelang Macramé Boho</span>
                    <span className="text-[0.76rem] font-light text-text-light flex items-center gap-1.5 mb-1.5">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-2.5 h-2.5 text-sage"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                      Karya Dewi · Malang
                    </span>
                    <span className="inline-block bg-cream py-0.5 px-2.5 rounded-full text-[0.62rem] font-bold tracking-[0.08em] uppercase text-sage">Aksesori</span>
                    <div className="mt-2 bg-cream rounded-[10px] py-2.5 px-3.5 font-serif italic text-[0.77rem] text-text-mid leading-[1.6]">
                      "Tali ini berasal dari benang katun daur ulang — sedikit demi sedikit saya kumpulkan…"
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <span className="text-[0.76rem] text-text-light font-normal">× 3</span>
                    <span className="text-[0.95rem] font-bold text-text-dark">Rp 165.000</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* ③ DETAIL PENGIRIMAN & PENERIMA */}
          <div className="bg-white border-[1.5px] border-cream-dark rounded-[24px] overflow-hidden">
            <div className="flex items-center gap-3.5 p-5 md:px-7 md:py-5 border-b border-cream-dark bg-warm-white">
              <div className="w-8 h-8 rounded-lg bg-cream-dark flex items-center justify-center text-brown-light shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <span className="font-serif text-[1.05rem] font-bold text-text-dark flex-1">Pengiriman & Penerima</span>
            </div>
            <div className="p-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <span className="text-[0.68rem] font-bold tracking-[0.16em] uppercase text-text-light block mb-2">Penerima</span>
                  <div className="text-[0.88rem] font-medium text-text-dark leading-[1.65]">
                    <span className="block">Anisah Rahmadhani</span>
                    <span className="block font-light text-text-mid">+62 812-3456-7890</span>
                    <span className="block font-light text-text-mid">anisah@email.com</span>
                  </div>
                </div>
                <div>
                  <span className="text-[0.68rem] font-bold tracking-[0.16em] uppercase text-text-light block mb-2">Alamat Pengiriman</span>
                  <div className="text-[0.88rem] font-medium text-text-dark leading-[1.65]">
                    <span className="block">Jl. Merdeka No. 12, RT 03/RW 05</span>
                    <span className="block font-light text-text-mid">Kel. Menteng, Kec. Menteng</span>
                    <span className="block font-light text-text-mid">Jakarta Pusat, DKI Jakarta 10310</span>
                  </div>
                </div>
                <div>
                  <span className="text-[0.68rem] font-bold tracking-[0.16em] uppercase text-text-light block mb-2">Kurir</span>
                  <div className="text-[0.88rem] font-medium text-text-dark leading-[1.65]">
                    <span className="block">JNE Reguler</span>
                    <span className="block font-light text-text-mid">Estimasi 3–5 hari kerja</span>
                    <span className="block font-light text-text-mid">Rp 15.000</span>
                  </div>
                </div>
                <div>
                  <span className="text-[0.68rem] font-bold tracking-[0.16em] uppercase text-text-light block mb-2">Catatan Pengrajin</span>
                  <div className="text-[0.88rem] font-medium text-text-dark leading-[1.65]">
                    <span className="block font-light text-text-mid italic">"Tolong bungkus dengan hati-hati ya kak, untuk hadiah. Terima kasih 🙏"</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ④ PESAN DARI PENGRAJIN */}
          <div className="bg-white border-[1.5px] border-cream-dark rounded-[24px] overflow-hidden">
            <div className="flex items-center gap-3.5 p-5 md:px-7 md:py-5 border-b border-cream-dark bg-warm-white">
              <div className="w-8 h-8 rounded-lg bg-[rgba(107,123,94,0.15)] flex items-center justify-center text-sage shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              </div>
              <span className="font-serif text-[1.05rem] font-bold text-text-dark flex-1">Pesan dari Pengrajin</span>
            </div>
            <div className="p-7 flex flex-col gap-3.5">
              
              <div className="bg-cream rounded-[16px] p-5 md:px-[22px] flex gap-3.5 items-start">
                <img src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80&auto=format&fit=crop&crop=faces" alt="Rina" className="w-11 h-11 rounded-full object-cover border-2 border-cream-dark shrink-0" />
                <div>
                  <span className="text-[0.82rem] font-semibold text-text-dark block mb-0.5">Rina</span>
                  <span className="text-[0.72rem] font-light text-text-light block mb-2">Pengrajin Rajut · Bandung</span>
                  <p className="font-serif italic text-[0.85rem] text-text-mid leading-[1.65]">
                    "Terima kasih sudah memilih karya saya. Saya akan mengemas tas ini dengan penuh kasih sayang. Semoga membawa kebahagiaan untuk kamu dan orang-orang tersayang 💛"
                  </p>
                </div>
              </div>

              <div className="bg-cream rounded-[16px] p-5 md:px-[22px] flex gap-3.5 items-start">
                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80&auto=format&fit=crop" alt="Dewi" className="w-11 h-11 rounded-full object-cover border-2 border-cream-dark shrink-0" />
                <div>
                  <span className="text-[0.82rem] font-semibold text-text-dark block mb-0.5">Dewi</span>
                  <span className="text-[0.72rem] font-light text-text-light block mb-2">Pengrajin Aksesori · Malang</span>
                  <p className="font-serif italic text-[0.85rem] text-text-mid leading-[1.65]">
                    "Setiap gelang yang kamu beli berarti satu hari saya bisa terus berkarya. Terima kasih dari lubuk hati yang paling dalam 🙏"
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* RIGHT: STICKY SUMMARY */}
        <div className="bg-cream rounded-[28px] p-10 pb-6 sticky top-[108px]">
          <h2 className="font-serif text-[1.4rem] font-bold text-text-dark mb-6">Ringkasan Pesanan</h2>

          {/* Items */}
          <div className="flex flex-col gap-3.5 mb-5 pb-5 border-b border-cream-dark">
            <div className="flex gap-3 items-center">
              <img src="https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=120&q=80&auto=format&fit=crop" alt="Produk" className="w-[52px] h-[52px] rounded-[10px] object-cover bg-cream-dark shrink-0" />
              <div className="flex-1">
                <span className="text-[0.84rem] font-semibold text-text-dark block leading-snug mb-0.5">Tas Rajut Pelangi</span>
                <span className="text-[0.72rem] text-text-light font-light block">oleh Rina · Bandung</span>
                <span className="text-[0.75rem] text-text-light block mt-0.5">× 1</span>
              </div>
              <span className="text-[0.88rem] font-bold text-text-dark shrink-0">Rp 185.000</span>
            </div>
            
            <div className="flex gap-3 items-center">
              <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=120&q=80&auto=format&fit=crop" alt="Produk" className="w-[52px] h-[52px] rounded-[10px] object-cover bg-cream-dark shrink-0" />
              <div className="flex-1">
                <span className="text-[0.84rem] font-semibold text-text-dark block leading-snug mb-0.5">Lilin Aromaterapi Lavender</span>
                <span className="text-[0.72rem] text-text-light font-light block">oleh Budi · Yogyakarta</span>
                <span className="text-[0.75rem] text-text-light block mt-0.5">× 2</span>
              </div>
              <span className="text-[0.88rem] font-bold text-text-dark shrink-0">Rp 150.000</span>
            </div>
            
            <div className="flex gap-3 items-center">
              <img src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=120&q=80&auto=format&fit=crop" alt="Produk" className="w-[52px] h-[52px] rounded-[10px] object-cover bg-cream-dark shrink-0" />
              <div className="flex-1">
                <span className="text-[0.84rem] font-semibold text-text-dark block leading-snug mb-0.5">Gelang Macramé Boho</span>
                <span className="text-[0.72rem] text-text-light font-light block">oleh Dewi · Malang</span>
                <span className="text-[0.75rem] text-text-light block mt-0.5">× 3</span>
              </div>
              <span className="text-[0.88rem] font-bold text-text-dark shrink-0">Rp 165.000</span>
            </div>
          </div>

          <div className="flex justify-between items-center py-[11px] border-b border-cream-dark">
            <span className="text-[0.87rem] text-text-mid font-normal">Subtotal (6 item)</span>
            <span className="text-[0.87rem] font-semibold text-text-dark">Rp 500.000</span>
          </div>
          <div className="flex justify-between items-center py-[11px] border-b border-cream-dark">
            <span className="text-[0.87rem] text-text-mid font-normal">Ongkos Kirim (JNE)</span>
            <span className="text-[0.87rem] font-semibold text-text-dark">Rp 15.000</span>
          </div>
          <div className="flex justify-between items-center py-[11px] border-b border-cream-dark">
            <span className="text-[0.87rem] text-text-mid font-normal">Biaya Layanan</span>
            <span className="text-[0.87rem] font-semibold text-text-dark">Rp 5.000</span>
          </div>
          <div className="flex justify-between items-center py-[11px]">
            <span className="text-[0.87rem] text-text-mid font-normal">Diskon Promo</span>
            <span className="text-[0.87rem] font-semibold text-sage">− Rp 0</span>
          </div>

          <div className="flex justify-between items-center pt-5 mt-2 border-t-2 border-brown">
            <span className="text-[1rem] font-bold text-text-dark">Total Bayar</span>
            <span className="font-serif text-[1.4rem] font-bold text-brown">Rp 520.000</span>
          </div>

          <div className="mt-6 bg-warm-white rounded-[16px] p-[18px_20px]">
            <span className="text-[0.7rem] font-bold tracking-[0.16em] uppercase text-text-light block mb-3.5">Status Pesanan</span>
            <div className="flex flex-col gap-0 relative">
              <div className="flex gap-3 items-start pb-[14px] relative">
                <div className="absolute left-[10px] top-[22px] w-[1.5px] h-[calc(100%-4px)] bg-cream-dark"></div>
                <div className="w-[21px] h-[21px] rounded-full bg-sage flex items-center justify-center shrink-0 relative z-10">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-[11px] h-[11px] text-white"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <div className="flex-1 pt-px">
                  <span className="text-[0.83rem] font-semibold text-text-dark block mb-[1px]">Pesanan Dibuat</span>
                  <span className="text-[0.72rem] font-light text-text-light">28 Mar 2026 · 14:32 WIB</span>
                </div>
              </div>
              
              <div className="flex gap-3 items-start pb-[14px] relative">
                <div className="absolute left-[10px] top-[22px] w-[1.5px] h-[calc(100%-4px)] bg-cream-dark"></div>
                <div className="w-[21px] h-[21px] rounded-full bg-cream-dark border-2 border-gold flex items-center justify-center shrink-0 relative z-10">
                  <div className="w-2 h-2 rounded-full bg-gold"></div>
                </div>
                <div className="flex-1 pt-px">
                  <span className="text-[0.83rem] font-semibold text-gold block mb-[1px]">Menunggu Pembayaran</span>
                  <span className="text-[0.72rem] font-light text-text-light">Batas: 29 Mar 2026 · 14:32 WIB</span>
                </div>
              </div>
              
              <div className="flex gap-3 items-start pb-[14px] relative">
                <div className="absolute left-[10px] top-[22px] w-[1.5px] h-[calc(100%-4px)] bg-cream-dark"></div>
                <div className="w-[21px] h-[21px] rounded-full bg-cream-dark flex items-center justify-center shrink-0 relative z-10">
                  <div className="w-2 h-2 rounded-full border-[1.5px] border-text-light bg-cream-dark"></div>
                </div>
                <div className="flex-1 pt-px">
                  <span className="text-[0.83rem] font-normal text-text-light block mb-[1px]">Diproses Pengrajin</span>
                  <span className="text-[0.72rem] font-light text-text-light">Setelah pembayaran terkonfirmasi</span>
                </div>
              </div>
              
              <div className="flex gap-3 items-start pb-[14px] relative">
                <div className="absolute left-[10px] top-[22px] w-[1.5px] h-[calc(100%-4px)] bg-cream-dark"></div>
                <div className="w-[21px] h-[21px] rounded-full bg-cream-dark flex items-center justify-center shrink-0 relative z-10">
                  <div className="w-2 h-2 rounded-full border-[1.5px] border-text-light bg-cream-dark"></div>
                </div>
                <div className="flex-1 pt-px">
                  <span className="text-[0.83rem] font-normal text-text-light block mb-[1px]">Dikirim</span>
                  <span className="text-[0.72rem] font-light text-text-light">Estimasi 1–2 hari setelah proses</span>
                </div>
              </div>
              
              <div className="flex gap-3 items-start relative">
                <div className="w-[21px] h-[21px] rounded-full bg-cream-dark flex items-center justify-center shrink-0 relative z-10">
                  <div className="w-2 h-2 rounded-full border-[1.5px] border-text-light bg-cream-dark"></div>
                </div>
                <div className="flex-1 pt-px">
                  <span className="text-[0.83rem] font-normal text-text-light block mb-[1px]">Diterima</span>
                  <span className="text-[0.72rem] font-light text-text-light">Estimasi 3–5 hari kerja</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 mt-6 border-b border-cream-dark pb-6">
            <Link href="/">
              <button className="w-full flex items-center justify-center gap-[9px] bg-brown hover:bg-brown-mid text-cream hover:-translate-y-px rounded-full p-[14px] text-[0.9rem] font-semibold tracking-[0.04em] transition-all cursor-pointer border-none">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                Kembali ke Beranda
              </button>
            </Link>
            <Link href="/produk">
              <button className="w-full flex items-center justify-center gap-[9px] bg-transparent hover:border-brown-light hover:text-brown border-[1.5px] border-cream-dark text-text-mid rounded-full p-[13px] text-[0.88rem] font-semibold tracking-[0.03em] transition-all cursor-pointer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[15px] h-[15px]"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                Lanjut Belanja
              </button>
            </Link>
          </div>

          <div className="flex items-center justify-center gap-1.5 mt-4 text-[0.75rem] text-text-light font-normal text-center w-full">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[13px] h-[13px]">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            Transaksi aman & terenkripsi SSL
          </div>

        </div>

      </div>

    </div>
  );
}
