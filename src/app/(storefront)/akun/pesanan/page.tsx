"use client";

import React, { useEffect, useState } from "react";
import AccountLayout from "@/components/account/AccountLayout";
import Link from "next/link";

export default function AkunPesananPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/orders/me")
      .then(async (res) => {
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || "Gagal mengambil data pesanan");
        }
        return res.json();
      })
      .then((data) => {
        setOrders(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const formatIDRCurrency = (val: number) => {
    return new Intl.NumberFormat("id-ID", { 
      style: "currency", 
      currency: "IDR", 
      minimumFractionDigits: 0 
    }).format(val);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Menunggu Pembayaran": return "bg-[#C49A5A]/20 text-[#C49A5A]";
      case "Dikemas": return "bg-sage/15 text-sage";
      case "Perlu Dikirim": return "bg-blue-50 text-blue-500";
      case "Dalam Perjalanan": return "bg-blue-50 text-blue-500";
      case "Selesai": return "bg-sage/15 text-sage";
      default: return "bg-cream-dark text-text-light";
    }
  };

  return (
    <AccountLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-cream-dark">
        <div>
          <h1 className="font-serif text-[1.8rem] font-bold text-text-dark">
            Pesanan Saya
          </h1>
          <p className="text-[0.87rem] text-text-light font-light mt-1">
            Pantau status pesanan dan riwayat belanjamu di Tinta Tutur.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-6">
        <button className="px-5 py-2 text-[0.85rem] font-medium bg-brown text-cream rounded-full whitespace-nowrap">Semua ({orders.length})</button>
        {["Belum Bayar", "Dikemas", "Dikirim", "Selesai"].map(tab => (
          <button key={tab} className="px-5 py-2 text-[0.85rem] font-medium text-text-mid bg-warm-white hover:bg-cream border border-cream-dark rounded-full whitespace-nowrap transition-colors">{tab}</button>
        ))}
      </div>

      <div className="flex flex-col gap-5">
        {loading ? (
          <div className="py-20 text-center">
            <div className="w-10 h-10 border-4 border-brown/30 border-t-brown rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-text-light">Memuat pesanan...</p>
          </div>
        ) : error ? (
          <div className="py-20 text-center bg-red-50 rounded-[24px] border border-red-100">
            <p className="text-red-500 font-medium">Ops! {error}</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="py-20 text-center bg-white border-[1.5px] border-cream-dark rounded-[24px]">
             <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto mb-4 text-text-light">
               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
             </div>
             <p className="text-text-dark font-bold text-[1.1rem] mb-1">Belum Ada Pesanan</p>
             <p className="text-text-light text-[0.85rem] mb-6">Mari temukan karya pengrajin yang sesuai dengan ceritamu.</p>
             <Link href="/produk" className="inline-flex px-8 py-3 bg-brown text-cream rounded-full font-bold text-[0.85rem] transition-all hover:bg-brown-mid">Mulai Belanja</Link>
          </div>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="bg-white border-[1.5px] border-cream-dark rounded-[24px] p-6 shadow-sm transition-all hover:shadow-md">
              <div className="flex flex-wrap items-center justify-between border-b border-cream-dark pb-4 mb-5 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-cream flex items-center justify-center text-brown">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                  </div>
                  <div>
                    <span className="font-bold text-[0.88rem] text-text-dark block leading-none mb-1">Order #{order.orderNumber}</span>
                    <span className="text-text-light text-[0.7rem] uppercase tracking-wider font-bold">{order.date}</span>
                  </div>
                </div>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-[0.68rem] font-bold tracking-[0.04em] uppercase ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>

              {/* Items List (Show first item and count if multiple) */}
              <div className="flex flex-col gap-4 mb-6">
                {Array.isArray(order.items) && order.items.length > 0 && (
                  <div className="flex gap-5">
                    <img className="w-[88px] h-[88px] rounded-2xl object-cover bg-cream shrink-0 border border-cream-dark" src={order.items[0].image} alt={order.items[0].name} />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-[1.1rem] font-bold text-text-dark mb-1 truncate">{order.items[0].name}</h4>
                      <p className="text-[0.82rem] text-text-light mb-2">dari {order.items[0].creator}</p>
                      <div className="flex items-center gap-3">
                         <span className="text-[0.85rem] font-medium text-text-mid">{order.items[0].quantity} x {formatIDRCurrency(order.items[0].price)}</span>
                         {order.items.length > 1 && (
                            <span className="text-[0.75rem] text-text-light font-light">+ {order.items.length - 1} produk lainnya</span>
                         )}
                      </div>
                    </div>
                    <div className="hidden md:flex flex-col items-end justify-center pl-6 border-l border-cream-dark text-right">
                      <span className="text-[0.75rem] text-text-light font-bold uppercase tracking-wider mb-1">Total Pesanan</span>
                      <span className="font-serif text-[1.2rem] font-bold text-brown">{formatIDRCurrency(order.total)}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-5 border-t border-cream-dark">
                <div className="md:hidden">
                   <span className="text-[0.75rem] text-text-light font-bold uppercase tracking-wider mr-2">Total:</span>
                   <span className="font-serif text-[1.1rem] font-bold text-brown">{formatIDRCurrency(order.total)}</span>
                </div>
                <div className="flex flex-wrap gap-2.5 items-center ml-auto">
                  {order.status === "Menunggu Pembayaran" && (
                    <button 
                      onClick={() => {
                        if (confirm(`Simulasikan pembayaran lunas untuk pesanan #${order.orderNumber}?`)) {
                          fetch("/api/debug/pay-order", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ orderNumber: order.orderNumber })
                          })
                          .then(res => res.json())
                          .then(data => {
                            if (data.success) {
                              alert("Berhasil! Status pesanan diperbarui menjadi Perlu Dikirim.");
                              window.location.reload();
                            } else {
                              alert("Gagal: " + data.error);
                            }
                          });
                        }
                      }}
                      className="px-6 py-2.5 rounded-full border-[1.5px] border-sage/50 text-sage text-[0.82rem] font-bold hover:bg-sage/5 transition-all"
                    >
                      Simulasikan Lunas (Dev)
                    </button>
                  )}
                  <Link href={`/konfirmasi/sukses?orderId=${order.orderNumber}`} className="px-6 py-2.5 rounded-full border-[1.5px] border-brown/30 text-brown text-[0.82rem] font-bold hover:bg-brown/5 transition-all">Lihat Detail</Link>
                  {order.status === "Menunggu Pembayaran" ? (
                    <button className="px-6 py-2.5 rounded-full bg-brown text-cream text-[0.82rem] font-bold hover:shadow-lg transition-all transform active:scale-95">Bayar Sekarang</button>
                  ) : (
                    <button className="px-6 py-2.5 rounded-full bg-sage text-white text-[0.82rem] font-bold hover:shadow-lg transition-all transform active:scale-95">Beli Lagi</button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

    </AccountLayout>
  );
}

