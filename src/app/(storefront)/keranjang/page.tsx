"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/contexts/CartContext";

export default function KeranjangPage() {
  const { items, updateQuantity, removeFromCart, selectedCartTotal, selectedCartCount, toggleSelection, toggleAllSelection } = useCart();

  const formattedTotal = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(selectedCartTotal);

  return (
    <div className="max-w-[1440px] mx-auto w-full bg-warm-white min-h-screen text-text-dark font-sans pt-[68px]">
      
      {/* PAGE HEADER */}
      <div className="px-6 md:px-[72px] pt-12">
        <div className="flex items-center gap-2 mb-3.5">
          <Link href="/" className="text-[0.78rem] font-normal text-text-light hover:text-brown tracking-[0.04em]">Home</Link>
          <span className="text-cream-dark text-[0.7rem]">&rsaquo;</span>
          <span className="text-[0.78rem] font-medium text-text-dark tracking-[0.04em]">Keranjang</span>
        </div>
        <h1 className="font-serif text-[2.4rem] font-bold tracking-[-0.02em] text-text-dark mb-1.5">
          Keranjang Belanja
        </h1>
        <span className="text-[0.9rem] text-text-light font-light">
          {items.length} produk di keranjang kamu
        </span>
      </div>

      {/* CART CONTENT */}
      <div className="px-6 md:px-[72px] py-10 pb-24 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10 items-start">
        
        {/* LEFT: CART ITEMS */}
        <div>
          <div className="flex flex-col gap-0">
            {/* Table Head */}
            <div className="hidden md:grid grid-cols-[2.2fr_1fr_1fr_1fr_40px] gap-4 py-3.5 border-b-[1.5px] border-cream-dark mb-1 items-center">
              <div className="flex items-center gap-4">
                <input 
                  type="checkbox" 
                  checked={items.length > 0 && items.every((i) => i.isSelected !== false)}
                  onChange={(e) => toggleAllSelection(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-brown focus:ring-brown cursor-pointer"
                />
                <span className="text-[0.7rem] font-semibold tracking-[0.15em] uppercase text-text-light">Produk</span>
              </div>
              <span className="text-[0.7rem] font-semibold tracking-[0.15em] uppercase text-text-light text-center">Harga</span>
              <span className="text-[0.7rem] font-semibold tracking-[0.15em] uppercase text-text-light text-center">Jumlah</span>
              <span className="text-[0.7rem] font-semibold tracking-[0.15em] uppercase text-text-light text-center">Subtotal</span>
              <span></span>
            </div>

            {items.length === 0 ? (
              <div className="text-center py-16 text-text-mid bg-white rounded-xl border border-cream-dark my-4">
                Keranjangmu membisu tanpa karya. 
                <br/> 
                <Link href="/produk" className="text-brown underline mt-2 block font-semibold hover:text-brown-mid">Jelajahi Produk</Link>
              </div>
            ) : (
              items.map((item) => (
                <div className="flex flex-col md:grid md:grid-cols-[2.2fr_1fr_1fr_1fr_40px] gap-3 md:gap-4 items-start md:items-center p-4 md:p-0 md:py-6 bg-white md:bg-transparent rounded-2xl md:rounded-none border border-cream-dark md:border-t-0 md:border-x-0 md:border-b mb-3 md:mb-0 relative" key={item.id}>
                  {/* TOP: Product Details */}
                  <div className="flex gap-4 items-start w-full">
                    <input 
                      type="checkbox" 
                      checked={item.isSelected !== false}
                      onChange={(e) => toggleSelection(item.id, e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300 text-brown focus:ring-brown cursor-pointer shrink-0 mt-2 md:mt-0"
                    />
                    <img className="w-20 h-20 md:w-24 md:h-24 rounded-2xl object-cover bg-cream shrink-0" src={item.image} alt={item.name} />
                    <div className="flex flex-col gap-1 flex-1">
                      <span className="font-serif text-[1rem] font-semibold text-text-dark leading-snug pr-6 md:pr-0">{item.name}</span>
                      <span className="text-[0.78rem] text-text-light font-light flex items-center gap-1.5 mt-0.5">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3 text-sage">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg> 
                        Karya {item.creator}
                      </span>
                      {item.selectedVariants && Object.keys(item.selectedVariants).length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {Object.entries(item.selectedVariants).map(([key, val]) => (
                            <span key={key} className="inline-block bg-warm-white border border-cream-dark px-2.5 py-0.5 rounded-full text-[0.65rem] font-semibold tracking-[0.08em] uppercase text-sage">
                              {key}: {val}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    {/* Remove Button for Mobile (Top Right) */}
                    <button className="md:hidden absolute top-4 right-4 w-7 h-7 flex items-center justify-center text-text-light hover:text-brown transition-colors" onClick={() => removeFromCart(item.id)}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                    </button>
                  </div>
                  
                  {/* MIDDLE/BOTTOM: Price, Quantity & Subtotal on Mobile / Columns on Desktop */}
                  <div className="w-full flex md:contents flex-col gap-3 mt-3 md:mt-0 pl-8 md:pl-0">
                    
                    {/* Price - hidden on mobile, shown as column on desktop */}
                    <span className="hidden md:block text-[0.92rem] font-semibold text-text-dark text-center">
                       {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(item.price)}
                    </span>
                    
                    {/* Mobile Price & Quantity & Subtotal Row */}
                    <div className="flex items-end justify-between w-full md:contents">
                      
                      {/* Quantity & Unit Price for Mobile */}
                      <div className="flex flex-col gap-2 md:contents">
                        <span className="md:hidden text-[0.85rem] font-semibold text-text-dark">
                           {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(item.price)}
                        </span>
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-0">
                          <button className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center border-[1.5px] border-cream-dark bg-warm-white rounded-lg text-[1rem] text-text-mid font-sans cursor-pointer transition-all hover:border-brown-light hover:text-brown" onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                          <span className="w-8 md:w-10 text-center text-[0.9rem] font-semibold text-text-dark">{item.quantity}</span>
                          <button className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center border-[1.5px] border-cream-dark bg-warm-white rounded-lg text-[1rem] text-text-mid font-sans cursor-pointer transition-all hover:border-brown-light hover:text-brown" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                        </div>
                      </div>

                      {/* Subtotal */}
                      <div className="flex flex-col items-end md:contents">
                        <span className="md:hidden text-[0.65rem] uppercase tracking-wider text-text-light font-semibold mb-0.5">Subtotal</span>
                        <span className="text-[0.95rem] font-bold text-brown md:text-center mt-2 md:mt-0">
                          {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(item.price * item.quantity)}
                        </span>
                      </div>

                    </div>
                  </div>
                  
                  {/* Remove Button for Desktop (Right Column) */}
                  <button className="hidden md:flex w-9 h-9 items-center justify-center border-none bg-transparent rounded-lg cursor-pointer transition-colors hover:bg-cream" onClick={() => removeFromCart(item.id)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 text-text-light">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Story Card */}
          <div className="bg-cream rounded-[20px] p-6 md:p-7 mt-4 flex gap-4 md:gap-5 items-start">
            <div className="w-10 h-10 bg-sage rounded-xl flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4.5 h-4.5 text-white">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
            <p className="text-[0.82rem] leading-[1.65] text-text-mid font-light">
              <strong className="font-semibold text-text-dark">Tahukah kamu?</strong> Setiap produk di keranjangmu dibuat oleh penyandang tunagrahita yang telah melalui proses pelatihan dan pendampingan. Dengan belanja di Tinta Tutur, kamu turut mendukung kemandirian ekonomi mereka.
            </p>
          </div>

          {/* Continue Shopping */}
          <div className="flex items-center gap-4 mt-8">
            <Link href="/produk" className="inline-flex items-center gap-2 text-brown text-[0.87rem] font-semibold tracking-[0.03em] transition-all hover:gap-3 group">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 transition-transform group-hover:-translate-x-1">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg> 
              Lanjut Belanja
            </Link>
          </div>
        </div>

        {/* RIGHT: ORDER SUMMARY */}
        <div className="bg-cream rounded-[28px] p-8 md:p-10 sticky top-[108px]">
          <h2 className="font-serif text-[1.4rem] font-bold text-text-dark mb-7">Ringkasan Pesanan</h2>

          <div className="flex justify-between items-center py-3 border-b border-cream-dark">
            <span className="text-[0.87rem] text-text-mid font-normal">Subtotal ({selectedCartCount} item)</span>
            <span className="text-[0.87rem] font-semibold text-text-dark">{formattedTotal}</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-cream-dark">
            <span className="text-[0.87rem] text-text-mid font-normal">Ongkos Kirim</span>
            <span className="text-[0.87rem] font-semibold text-text-dark">Rp 0</span>
          </div>
          <div className="flex justify-between items-center py-3">
            <span className="text-[0.87rem] text-text-mid font-normal">Biaya Layanan</span>
            <span className="text-[0.87rem] font-semibold text-text-dark">{selectedCartCount > 0 ? "Rp 5.000" : "Rp 0"}</span>
          </div>

          <div className="flex gap-2 mt-5">
            <input className="flex-1 bg-warm-white border-[1.5px] border-cream-dark rounded-full px-4.5 py-2.5 text-[0.84rem] text-text-dark outline-none transition-colors focus:border-brown-light placeholder:text-text-light" type="text" placeholder="Kode promo" />
            <button className="bg-cream-dark text-brown border-none rounded-full px-5 py-2.5 text-[0.82rem] font-semibold cursor-pointer transition-colors hover:bg-brown hover:text-cream whitespace-nowrap">Terapkan</button>
          </div>

          <div className="flex justify-between items-center pt-5 mt-2 border-t-2 border-brown">
            <span className="text-[1rem] font-bold text-text-dark">Total</span>
            <span className="font-serif text-[1.4rem] font-bold text-brown">
              {selectedCartCount > 0 
                ? new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(selectedCartTotal + 5000)
                : "Rp 0"
              }
            </span>
          </div>

          <div className="bg-warm-white rounded-2xl p-4 md:p-[18px_20px] my-6 flex items-start gap-3">
            <div className="w-9 h-9 bg-sage rounded-[10px] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-white">
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <p className="text-[0.8rem] leading-[1.6] text-text-mid font-light">
              <strong className="font-semibold text-text-dark">Dampak pembelianmu:</strong> Mendukung kreativitas para kreator menuju kemandirian ekonomi.
            </p>
          </div>

          <Link href="/pembayaran">
            <button className="block w-full bg-brown text-cream border-none rounded-full p-4 text-[0.95rem] font-semibold tracking-[0.04em] cursor-pointer transition-all hover:bg-brown-mid hover:-translate-y-px text-center mt-2 disabled:bg-opacity-50 disabled:cursor-not-allowed" onClick={(e) => { if (selectedCartCount === 0) e.preventDefault(); }}>
              Lanjut ke Pembayaran
            </button>
          </Link>
          
          <div className="flex items-center justify-center gap-1.5 mt-4 text-[0.75rem] text-text-light font-normal w-full">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[14px] h-[14px]">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            Transaksi aman & terenkripsi
          </div>
        </div>
      </div>
      
    </div>
  );
}
