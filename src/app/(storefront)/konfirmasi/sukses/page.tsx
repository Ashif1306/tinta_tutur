"use client";

import React, { useEffect, useState, Suspense, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/contexts/CartContext";

import { InvoiceTemplate } from "@/components/InvoiceTemplate";

function SuksesContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("orderId");
  const { clearSelectedCart } = useCart();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const clearedRef = useRef(false);

  useEffect(() => {
    if (orderNumber) {
      fetch(`/api/orders/${orderNumber}`)
        .then(async (res) => {
          if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || "Gagal mengambil data pesanan");
          }
          return res.json();
        })
        .then((data) => {
          setOrder(data);
          setLoading(false);
          // Hanya clear keranjang jika belum pernah dicrear pada mount ini
          if (!clearedRef.current) {
            clearSelectedCart();
            clearedRef.current = true;
          }
        })
        .catch((err) => {
          console.error(err);
          setError(err.message);
          setLoading(false);
        });
    } else {
      setLoading(false);
      setError("Order ID tidak ditemukan.");
    }
  }, [orderNumber]);

  const formatIDRCurrency = (val: number) => {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(val);
  };

  const handleDownloadInvoice = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-warm-white flex items-center justify-center pt-[68px]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-brown/30 border-t-brown rounded-full animate-spin"></div>
          <p className="text-text-mid font-medium">Memuat rincian pesanan...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-warm-white flex items-center justify-center pt-[68px] px-6">
        <div className="bg-white border-[1.5px] border-cream-dark rounded-[24px] p-8 max-w-md w-full text-center shadow-sm">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          </div>
          <h2 className="font-serif text-[1.5rem] font-bold text-text-dark mb-2">Ops! Terjadi Kesalahan</h2>
          <p className="text-text-mid font-light leading-relaxed mb-8">{error || "Kami tidak dapat menemukan detail pesanan Anda."}</p>
          <Link href="/" className="block w-full bg-brown text-cream rounded-full py-3.5 font-semibold transition-all hover:bg-brown-mid">
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* PRINT VERSION (Hidden on screen) */}
      <div className="print-only">
        <InvoiceTemplate order={order} />
      </div>

      {/* WEB VERSION (Hidden on print) */}
      <div className="no-print">
        <div className="max-w-[1440px] mx-auto w-full bg-warm-white min-h-screen text-text-dark font-sans pt-[68px] pb-24">
      {/* SUCCESS HERO BANNER */}
      <div className="mt-10 mx-6 md:mx-[72px] bg-cream rounded-[32px] py-14 px-8 md:px-16 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 items-center relative overflow-hidden shadow-sm">
        {/* Decorative background circles */}
        <div className="absolute w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle,rgba(107,123,94,0.12)_0%,transparent_70%)] -top-20 -right-14 pointer-events-none"></div>
        <div className="absolute w-[240px] h-[240px] rounded-full bg-[radial-gradient(circle,rgba(196,154,90,0.10)_0%,transparent_70%)] -bottom-14 left-[40%] pointer-events-none"></div>

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#E6F4EA] border border-[#1E8E3E]/20 rounded-full py-1.5 px-4 pl-2 mb-6">
            <div className="w-6 h-6 bg-[#1E8E3E] rounded-full flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-3.5 h-3.5 text-white"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <span className="text-[0.78rem] font-bold text-[#1E8E3E] tracking-[0.04em] uppercase">Pembayaran Berhasil</span>
          </div>

          <h1 className="font-serif text-[2.8rem] md:text-[3.2rem] font-bold tracking-[-0.03em] text-text-dark leading-[1.05] mb-4">
            Horay! Pesananmu<br />siap diproses ✨
          </h1>
          <p className="text-[1.05rem] font-light text-text-mid leading-[1.8] max-w-xl mb-8">
            Pembayaran untuk pesanan <strong className="font-semibold text-text-dark">#{order.orderNumber}</strong> telah kami terima. Pengrajin kami akan segera menyiapkan karya terbaik mereka khusus untukmu.
          </p>

          <div className="flex flex-wrap gap-10">
            <div>
              <span className="text-[0.68rem] font-bold tracking-[0.18em] uppercase text-text-light block mb-1.5">Total Bayar</span>
              <span className="font-serif text-[1.2rem] font-bold text-brown block">{formatIDRCurrency(order.total)}</span>
            </div>
            <div>
              <span className="text-[0.68rem] font-bold tracking-[0.18em] uppercase text-text-light block mb-1.5">Metode Bayar</span>
              <span className="text-[0.95rem] font-bold text-text-dark block">Duitku Payment</span>
            </div>
            <div>
              <span className="text-[0.68rem] font-bold tracking-[0.18em] uppercase text-text-light block mb-1.5">Tanggal</span>
              <span className="text-[0.95rem] font-bold text-text-dark block">{order.date}</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 w-full lg:w-[320px]">
          <div className="bg-white border-[1.5px] border-cream-dark rounded-[24px] p-8 text-center shadow-lg">
             <div className="w-16 h-16 bg-sage/10 text-sage rounded-full flex items-center justify-center mx-auto mb-6 scale-110">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
             </div>
             <p className="text-[0.85rem] text-text-mid leading-relaxed mb-6">
               Terima kasih telah mendukung <strong className="font-semibold">kemandirian ekonomi</strong> pengrajin lokal melalui Tinta Tutur.
             </p>
             <Link href="/" className="block w-full bg-brown text-cream rounded-full py-3.5 font-semibold transition-all hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0">
               Beranda
             </Link>
          </div>
        </div>
      </div>

      <div className="px-6 md:px-[72px] mt-12 grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12">
        {/* LEFT: ORDER CONTENT */}
        <div className="flex flex-col gap-8">
          
          {/* PRODUCT LIST */}
          <div className="bg-white border-[1.5px] border-cream-dark rounded-[28px] overflow-hidden shadow-sm">
            <div className="flex items-center gap-3.5 p-6 md:px-8 border-b border-cream-dark bg-warm-white/50">
              <div className="w-9 h-9 rounded-xl bg-sage/10 text-sage flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              </div>
              <h2 className="font-serif text-[1.15rem] font-bold text-text-dark">Rincian Produk</h2>
            </div>
            <div className="p-6 md:p-8">
              <div className="flex flex-col gap-6">
                {order.items && Array.isArray(order.items) && order.items.map((item: any, idx: number) => (
                  <div key={idx} className="flex gap-4 items-start md:items-center">
                    <img src={item.image} alt={item.name} className="w-16 h-16 md:w-20 md:h-20 rounded-2xl object-cover bg-cream-dark shrink-0 shadow-sm" />
                    <div className="flex-1 flex flex-col md:flex-row justify-between gap-2 md:gap-4 md:items-center">
                      <div className="flex-1">
                        <span className="text-[0.95rem] md:text-[1rem] font-bold text-text-dark block leading-tight mb-1">{item.name}</span>
                        <span className="text-[0.75rem] md:text-[0.8rem] text-text-light font-light block mb-2">oleh {item.creator}</span>
                        <div className="flex flex-wrap items-center gap-2 md:gap-3">
                           {item.category && (
                             <span className="text-[0.65rem] md:text-[0.75rem] bg-cream px-2 py-0.5 rounded-md font-bold text-sage uppercase">
                               {typeof item.category === 'object' ? item.category.name : item.category}
                             </span>
                           )}
                           <span className="text-[0.75rem] md:text-[0.8rem] text-text-mid font-medium">Qty: {item.quantity}</span>
                        </div>
                        {item.selectedVariants && Object.keys(item.selectedVariants).length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {Object.entries(item.selectedVariants).map(([key, val]) => (
                              <span key={key} className="inline-block bg-warm-white border border-cream-dark px-2 py-0.5 rounded-full text-[0.6rem] font-semibold tracking-[0.08em] uppercase text-sage">
                                {key}: {String(val)}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <span className="text-[0.9rem] md:text-[1rem] font-bold text-text-dark shrink-0 mt-1 md:mt-0">{formatIDRCurrency(item.price)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SHIPPING & NOTES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border-[1.5px] border-cream-dark rounded-[28px] p-8 shadow-sm">
                <span className="text-[0.7rem] font-bold tracking-[0.16em] uppercase text-text-light block mb-4">Informasi Pengiriman</span>
                <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-brown shink-0 mt-0.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    <div>
                      <p className="text-[0.9rem] font-bold text-text-dark">{order.customerName}</p>
                      <p className="text-[0.85rem] text-text-mid font-light">Penerima Pesanan</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-brown shink-0 mt-0.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    <div>
                      <p className="text-[0.88rem] text-text-dark font-normal leading-relaxed">
                        {order.address?.address}<br />
                        {order.address?.kelurahan}, {order.address?.kecamatan}<br />
                        {order.address?.kota}, {order.address?.provinsi} {order.address?.kodePos}
                      </p>
                    </div>
                  </div>
                </div>
            </div>
            
            <div className="bg-[#EEF5F0] border-[1.5px] border-[#4A7C59]/10 rounded-[28px] p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-24 h-24 text-[#4A7C59]"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                </div>
                <span className="text-[0.7rem] font-bold tracking-[0.16em] uppercase text-[#4A7C59] block mb-4">Langkah Selanjutnya</span>
                <div className="flex flex-col gap-4 relative z-10">
                   <div className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#4A7C59] text-white flex items-center justify-center text-[0.7rem] font-bold shrink-0">1</div>
                      <p className="text-[0.85rem] text-[#3A6349] font-light leading-relaxed">
                        Pengrajin kami akan mulai memproses pesananmu dalam waktu <strong className="font-semibold text-[#1E8E3E]">1x24 jam</strong>.
                      </p>
                   </div>
                   <div className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#4A7C59] text-white flex items-center justify-center text-[0.7rem] font-bold shrink-0">2</div>
                      <p className="text-[0.85rem] text-[#3A6349] font-light leading-relaxed">
                        Nomor resi pengiriman akan dikirimkan otomatis ke emailmu setelah paket diserahkan ke kurir.
                      </p>
                   </div>
                   <div className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#4A7C59] text-white flex items-center justify-center text-[0.7rem] font-bold shrink-0">3</div>
                      <p className="text-[0.85rem] text-[#3A6349] font-light leading-relaxed">
                        Hubungi kami via WhatsApp jika ada pertanyaan lebih lanjut mengenai pesananmu.
                      </p>
                   </div>
                </div>
            </div>
          </div>
        </div>

        {/* RIGHT: COST SUMMARY */}
        <div className="bg-white border-[1.5px] border-cream-dark rounded-[32px] p-10 shadow-sm h-fit sticky top-[108px]">
           <h3 className="font-serif text-[1.25rem] font-bold text-text-dark mb-6">Rincian Pembayaran</h3>
           
           <div className="flex flex-col gap-4 mb-6 pb-6 border-b border-cream-dark">
              <div className="flex justify-between items-center text-[0.9rem] text-text-mid">
                <span>Total Harga Produk</span>
                <span className="font-semibold text-text-dark">{formatIDRCurrency(order.total - order.shippingCost - order.serviceFee)}</span>
              </div>
              <div className="flex justify-between items-center text-[0.9rem] text-text-mid">
                <span>Ongkos Kirim</span>
                <span className="font-semibold text-text-dark">{formatIDRCurrency(order.shippingCost)}</span>
              </div>
              <div className="flex justify-between items-center text-[0.9rem] text-text-mid">
                <span>Biaya Layanan</span>
                <span className="font-semibold text-text-dark">{formatIDRCurrency(order.serviceFee)}</span>
              </div>
           </div>

           <div className="flex justify-between items-center mb-10">
              <span className="text-[1.1rem] font-bold text-text-dark">Total Bayar</span>
              <span className="font-serif text-[1.6rem] font-bold text-brown">{formatIDRCurrency(order.total)}</span>
           </div>

           <div className="flex flex-col gap-3">
              <button 
                onClick={handleDownloadInvoice}
                className="w-full bg-sage/10 text-sage hover:bg-sage hover:text-white rounded-full py-4 font-bold text-[0.9rem] transition-all flex items-center justify-center gap-2"
              >
                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                 Unduh Invoice (PDF)
              </button>
              <div className="bg-warm-white border border-cream-dark rounded-[20px] p-5 flex items-center gap-4 mt-2">
                 <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm tracking-tighter text-[0.65rem] font-black text-brown border border-cream-dark">
                    TT
                 </div>
                 <p className="text-[0.78rem] text-text-mid font-light leading-relaxed">
                   Setiap rupiah dari transaksimu berdampak pada keberlanjutan tradisi pengrajin lokal.
                 </p>
              </div>
           </div>
        </div>
      </div>
        </div>
      </div>
    </>
  );
}

export default function SuksesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-warm-white flex items-center justify-center pt-[68px]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-brown/30 border-t-brown rounded-full animate-spin"></div>
          <p className="text-text-mid font-medium">Memuat...</p>
        </div>
      </div>
    }>
      <SuksesContent />
    </Suspense>
  );
}
