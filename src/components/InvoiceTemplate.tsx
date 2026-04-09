"use client";

import React, { useEffect, useState } from "react";

interface InvoiceTemplateProps {
  order: any;
}

export const InvoiceTemplate: React.FC<InvoiceTemplateProps> = ({ order }) => {
  if (!order) return null;

  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    fetch("/api/public/settings")
      .then(res => res.json())
      .then(data => setSettings(data))
      .catch(err => console.error("Failed to fetch settings", err));
  }, []);

  const formatIDRCurrency = (val: number) => {
    return new Intl.NumberFormat("id-ID", { 
      style: "currency", 
      currency: "IDR", 
      minimumFractionDigits: 0 
    }).format(val);
  };

  return (
    <div className="bg-white p-12 text-text-dark font-sans max-w-[800px] mx-auto min-h-[1000px] flex flex-col">
      {/* HEADER */}
      <div className="flex justify-between items-start border-b-2 border-cream-dark pb-8 mb-10">
        <div className="flex-1">
          {settings?.logo ? (
            <img 
              src={settings.logo} 
              alt={settings.siteName} 
              className="h-14 max-w-[240px] w-auto object-contain mb-4" 
            />
          ) : (
            <h1 className="font-serif text-[2.5rem] font-bold text-brown leading-none mb-1">
              {settings?.siteName || "TINTA TUTUR"}
            </h1>
          )}
          <p className="text-[0.8rem] text-text-light tracking-widest uppercase mb-4">
            {settings?.slogan || "Kandungan Cerita dalam Setiap Karya"}
          </p>
          <div className="text-[0.85rem] text-text-mid flex flex-col gap-0.5">
            <p>Email: {settings?.email || "halo@tintatutur.com"}</p>
            <p>WhatsApp: {settings?.phone || "+62 812-3456-7890"}</p>
          </div>
        </div>
        <div className="text-right">
          <h2 className="text-[1.8rem] font-bold text-text-dark uppercase tracking-tighter mb-1">INVOICE</h2>
          <p className="text-brown font-bold text-[1.1rem]">#{order.orderNumber}</p>
          <div className="mt-4 text-[0.85rem] text-text-mid">
            <p className="font-semibold text-text-dark">Tanggal Pesanan:</p>
            <p>{order.date}</p>
          </div>
        </div>
      </div>

      {/* CUSTOMER & DETAILS */}
      <div className="grid grid-cols-2 gap-12 mb-12">
        <div>
          <h3 className="text-[0.7rem] font-bold tracking-[0.15em] uppercase text-text-light mb-3">Ditagih ke:</h3>
          <p className="text-[1.1rem] font-bold text-text-dark">{order.customerName}</p>
          <p className="text-[0.9rem] text-text-mid mt-1">{order.customerEmail}</p>
        </div>
        <div>
          <h3 className="text-[0.7rem] font-bold tracking-[0.15em] uppercase text-text-light mb-3">Tujuan Pengiriman:</h3>
          <div className="text-[0.9rem] text-text-dark leading-relaxed">
            <p className="font-semibold">{order.customerName}</p>
            <p>{order.address?.address}</p>
            <p>{order.address?.kelurahan}, {order.address?.kecamatan}</p>
            <p>{order.address?.kota}, {order.address?.provinsi} {order.address?.kodePos}</p>
          </div>
        </div>
      </div>

      {/* ITEMS TABLE */}
      <div className="flex-1">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-text-dark">
              <th className="py-4 text-[0.75rem] font-bold uppercase tracking-wider text-text-mid">Produk</th>
              <th className="py-4 text-center text-[0.75rem] font-bold uppercase tracking-wider text-text-mid w-20">Qty</th>
              <th className="py-4 text-right text-[0.75rem] font-bold uppercase tracking-wider text-text-mid w-32">Harga</th>
              <th className="py-4 text-right text-[0.75rem] font-bold uppercase tracking-wider text-text-mid w-32">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-dark">
            {order.items?.map((item: any, idx: number) => (
              <tr key={idx}>
                <td className="py-5">
                  <p className="font-bold text-[0.95rem] text-text-dark">{item.name}</p>
                  <p className="text-[0.75rem] text-text-light italic">oleh {item.creator}</p>
                </td>
                <td className="py-5 text-center text-[0.9rem]">{item.quantity}</td>
                <td className="py-5 text-right text-[0.9rem]">{formatIDRCurrency(item.price)}</td>
                <td className="py-5 text-right font-bold text-[0.9rem]">{formatIDRCurrency(item.price * item.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* SUMMARY */}
      <div className="mt-12 border-t-2 border-cream-dark pt-8">
        <div className="flex flex-col items-end gap-3">
          <div className="flex justify-between w-[320px] text-[0.9rem] text-text-mid">
            <span>Subtotal Produk</span>
            <span>{formatIDRCurrency(order.total - order.shippingCost - order.serviceFee)}</span>
          </div>
          <div className="flex justify-between w-[320px] text-[0.9rem] text-text-mid">
            <span>Ongkos Pengiriman</span>
            <span>{formatIDRCurrency(order.shippingCost)}</span>
          </div>
          <div className="flex justify-between w-[320px] text-[0.9rem] text-text-mid pb-3 border-b border-cream-dark">
            <span>Biaya Layanan</span>
            <span>{formatIDRCurrency(order.serviceFee)}</span>
          </div>
          <div className="flex justify-between w-[320px] pt-2">
            <span className="text-[1.1rem] font-bold text-text-dark">Total Pembayaran</span>
            <span className="text-[1.4rem] font-bold text-brown font-serif">{formatIDRCurrency(order.total)}</span>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-20 text-center border-t border-cream-dark pt-8">
        <p className="text-[0.85rem] text-text-mid mb-2 font-medium">Terima kasih telah berbelanja di {settings?.siteName || "Tinta Tutur"}.</p>
        <p className="text-[0.75rem] text-text-light italic leading-relaxed max-w-lg mx-auto">
          {settings?.description || "Setiap karya yang Anda beli mendukung kemandirian ekonomi pengrajin lokal dan pelestarian budaya kita."}
        </p>
      </div>
    </div>
  );
};
