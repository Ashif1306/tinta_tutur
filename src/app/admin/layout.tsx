"use client";

import AdminGuard from "@/components/auth/AdminGuard";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { useSettings } from "@/contexts/SettingsContext";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { settings } = useSettings();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const getLinkClass = (route: string) => {
    // Exact match for /admin to avoid matching child routes, otherwise check prefix via === for strict active state
    const isActive = pathname === route;
    return `flex items-center gap-3.5 px-8 py-3 text-[0.9rem] transition-all border-l-[3px] ${
      isActive 
        ? "text-[#5C4033] font-semibold border-[#5C3D2E] bg-[#F5F0E8]" 
        : "text-[#5C4033] font-medium border-transparent hover:bg-[#F5F0E8] hover:text-[#5C3D2E]"
    }`;
  };

  const getIconClass = (route: string) => {
    const isActive = pathname === route;
    return `w-[18px] h-[18px] ${isActive ? "opacity-100" : "opacity-80"}`;
  };

  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-[#f8f9fa] text-[#2C1F14] font-sans antialiased">
        {/* MOBILE SIDEBAR OVERLAY */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-[90] md:hidden" 
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* SIDEBAR */}
        <aside className={`w-[280px] bg-white border-r border-[#5C3D2E]/10 h-screen fixed top-0 left-0 flex flex-col z-[100] shadow-[2px_0_10px_rgba(0,0,0,0.02)] transition-transform duration-300 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
          <div className="p-[30px_32px] border-b border-[#5C3D2E]/10">
            <Link href="/" className="group block mb-2">
              {settings?.logo ? (
                <img src={settings.logo} alt={settings.siteName} className="h-9 max-w-[180px] w-auto object-contain transition-transform group-hover:scale-105" />
              ) : (
                <span className="font-serif text-[1.4rem] font-bold text-[#5C3D2E] uppercase tracking-[0.08em] block">
                  {settings?.siteName || "Tinta Tutur"}
                </span>
              )}
            </Link>
            <span className="text-[0.65rem] font-bold bg-[#6B7B5E] text-white py-1 px-2 mb-1 rounded-[4px] tracking-[0.1em] uppercase inline-block">
              Admin Portal
            </span>
          </div>

          <ul className="py-6 list-none flex-1 overflow-y-auto">
            <span className="text-[0.7rem] font-semibold text-[#9E8070] uppercase tracking-[0.15em] px-8 my-4 block">Menu Utama</span>
            <li>
              <Link onClick={() => setIsMobileMenuOpen(false)} href="/admin" className={getLinkClass("/admin")}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={getIconClass("/admin")}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                Dashboard
              </Link>
            </li>
            <li>
              <Link onClick={() => setIsMobileMenuOpen(false)} href="/admin/pos" className={getLinkClass("/admin/pos")}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={getIconClass("/admin/pos")}><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                Sistem Kasir (POS)
              </Link>
            </li>

            <span className="text-[0.7rem] font-semibold text-[#9E8070] uppercase tracking-[0.15em] px-8 mt-6 mb-2 block">Kurasi & Pemberdayaan</span>
            {[
              { label: 'Kurasi Cerita', route: '/admin/cerita', icon: (route: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={getIconClass(route)}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> }, 
              { label: 'Katalog Karya', route: '/admin/produk', icon: (route: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={getIconClass(route)}><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg> }, 
              { label: 'Kategori', route: '/admin/kategori', icon: (route: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={getIconClass(route)}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg> }, 
              { label: 'Mitra Tunagrahita', route: '/admin/mitra', icon: (route: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={getIconClass(route)}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> }
            ].map((item) => (
              <li key={item.label}>
                 <Link onClick={() => setIsMobileMenuOpen(false)} href={item.route} className={getLinkClass(item.route)}>
                  {item.icon(item.route)}
                  {item.label}
                </Link>
              </li>
            ))}

            <span className="text-[0.7rem] font-semibold text-[#9E8070] uppercase tracking-[0.15em] px-8 mt-6 mb-2 block">Operasional</span>
            {[
              { label: 'Pesanan', route: '/admin/pesanan', icon: (route: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={getIconClass(route)}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg> }, 
              { label: 'Pengiriman', route: '/admin/pengiriman', icon: (route: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={getIconClass(route)}><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg> }, 
              { label: 'Pembayaran', route: '/admin/pembayaran', icon: (route: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={getIconClass(route)}><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg> },
              { label: 'Customer', route: '/admin/customer', icon: (route: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={getIconClass(route)}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> }
            ].map((item) => (
              <li key={item.label}>
                 <Link onClick={() => setIsMobileMenuOpen(false)} href={item.route} className={getLinkClass(item.route)}>
                  {item.icon(item.route)}
                  {item.label}
                </Link>
              </li>
            ))}

            <span className="text-[0.7rem] font-semibold text-[#9E8070] uppercase tracking-[0.15em] px-8 mt-6 mb-2 block">Pemasaran & Promosi</span>
            {[
              { label: 'Kupon Diskon', route: '/admin/kupon', icon: (route: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={getIconClass(route)}><path d="M2 12A10 10 0 1 0 22 12a10 10 0 1 0-20 0"/><path d="m15 9-6 6"/><path d="M9 9h.01"/><path d="M15 15h.01"/></svg> }
            ].map((item) => (
              <li key={item.label}>
                 <Link onClick={() => setIsMobileMenuOpen(false)} href={item.route} className={getLinkClass(item.route)}>
                  {item.icon(item.route)}
                  {item.label}
                </Link>
              </li>
            ))}

            <span className="text-[0.7rem] font-semibold text-[#9E8070] uppercase tracking-[0.15em] px-8 mt-6 mb-2 block">Sistem & Konfigurasi</span>
            {[
              { label: 'Pengaturan', route: '/admin/pengaturan', icon: (route: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={getIconClass(route)}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg> }
            ].map((item) => (
              <li key={item.label}>
                 <Link onClick={() => setIsMobileMenuOpen(false)} href={item.route} className={getLinkClass(item.route)}>
                  {item.icon(item.route)}
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="p-6 px-8 border-t border-[#5C3D2E]/10 flex items-center gap-3.5">
            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80&auto=format&fit=crop" className="w-10 h-10 rounded-full object-cover border-2 border-[#EDE5D8]" alt="Admin" />
            <div className="flex flex-col">
              <span className="text-[0.85rem] font-bold text-[#2C1F14]">Budi Santoso</span>
              <span className="text-[0.75rem] text-[#9E8070]">Super Admin</span>
            </div>
            <button className="ml-auto text-[#9E8070] hover:text-[#e74c3c]" onClick={() => { localStorage.removeItem('user'); window.location.href='/admin-login'; }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[16px] h-[16px]"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            </button>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 ml-0 md:ml-[280px] flex flex-col min-h-screen">
          
          {/* TOPBAR */}
          <header className="h-[76px] bg-white border-b border-[#5C3D2E]/10 flex items-center justify-between px-6 md:px-10 sticky top-0 z-50">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsMobileMenuOpen(true)}
                className="md:hidden w-10 h-10 flex items-center justify-center text-[#5C3D2E] rounded-full hover:bg-gray-100"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
              </button>
              
              <div className="hidden md:flex items-center bg-[#f8f9fa] border border-[#5C3D2E]/10 rounded-full py-2 px-5 w-[360px]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-[#9E8070] mr-3"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                <input type="text" placeholder="Cari pesanan, produk, atau pengrajin..." className="border-none bg-transparent outline-none font-sans text-[0.85rem] w-full text-[#2C1F14]" />
              </div>
            </div>
            <div className="flex items-center gap-5">
              <button className="w-[38px] h-[38px] rounded-full border border-[#5C3D2E]/10 bg-white flex items-center justify-center text-[#5C4033] relative hover:bg-[#F5F0E8] hover:text-[#5C3D2E] transition-all">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                <span className="absolute -top-1 -right-1 bg-[#e74c3c] text-white text-[0.6rem] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">3</span>
              </button>
            </div>
          </header>

          <div className="p-4 md:p-10 flex-1 overflow-x-hidden">
            {children}
          </div>
        </main>
      </div>
    </AdminGuard>
  );
}
