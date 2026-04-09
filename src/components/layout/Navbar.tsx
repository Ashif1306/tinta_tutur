"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

import { useSettings } from "@/contexts/SettingsContext";

export default function Navbar() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { data: session } = useSession();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { settings } = useSettings();
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      router.push(`/produk?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-[100] bg-[rgba(250,247,242,0.92)] backdrop-blur-[12px] border-b border-[rgba(92,61,46,0.08)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-[68px] flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 z-10 group"
          >
            {settings?.logo ? (
               <img 
                 src={settings.logo} 
                 alt={settings.siteName || "Logo"} 
                 className="h-12 max-h-14 max-w-[240px] w-auto object-contain transition-transform group-hover:scale-105" 
               />
            ) : (
              <span className="font-serif text-[1.25rem] font-bold tracking-[0.08em] text-brown uppercase">
                {settings?.siteName || "Tinta Tutur"}
              </span>
            )}
          </Link>

          <ul className="hidden md:flex gap-9 list-none items-center">
            <li><Link href="/" className="text-[0.85rem] font-medium text-text-mid tracking-[0.02em] transition-colors hover:text-brown">Home</Link></li>
            <li><Link href="/produk" className="text-[0.85rem] font-medium text-text-mid tracking-[0.02em] transition-colors hover:text-brown">Produk</Link></li>
            <li><Link href="/tentang" className="text-[0.85rem] font-medium text-text-mid tracking-[0.02em] transition-colors hover:text-brown">Tentang Kami</Link></li>
            <li><Link href="/cerita" className="text-[0.85rem] font-medium text-text-mid tracking-[0.02em] transition-colors hover:text-brown">Cerita</Link></li>
            <li><Link href="/kontak" className="text-[0.85rem] font-medium text-text-mid tracking-[0.02em] transition-colors hover:text-brown">Kontak</Link></li>
          </ul>

          <div className="flex items-center gap-5 z-10">
            {/* Search Toggle */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="relative text-text-mid hover:text-brown transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>

            {/* Wishlist */}
            <Link href="/akun/wishlist" className="relative text-text-mid hover:text-brown transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-brown text-white text-[0.6rem] font-bold px-1.5 py-0.5 rounded-full min-w-[16px] text-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link href="/keranjang" className="relative text-text-mid hover:text-brown transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-sage text-white text-[0.6rem] font-bold px-1.5 py-0.5 rounded-full min-w-[16px] text-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {session ? (
              <div className="relative">
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)} 
                  className="flex items-center gap-2 text-text-mid hover:text-brown transition-colors ml-2 focus:outline-none"
                >
                  {session.user?.image ? (
                    <img src={session.user.image} alt="Profile" className="w-8 h-8 rounded-full border border-brown/20 object-cover" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-cream-dark border border-brown/20 flex items-center justify-center">
                      <svg className="w-4 h-4 text-brown" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </div>
                  )}
                </button>

                {isProfileOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)} />
                    <div className="absolute right-0 mt-3 w-48 bg-white border border-[rgba(92,61,46,0.1)] rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.06)] py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="px-4 py-2 border-b border-cream-dark/60 mb-1">
                        <p className="text-[0.8rem] font-semibold text-text-dark truncate">
                          {session.user?.name || "Pengguna"}
                        </p>
                        <p className="text-[0.7rem] text-text-light truncate mt-0.5">
                          {session.user?.email || ""}
                        </p>
                      </div>
                      {(session.user as any)?.role === "admin" && (
                        <Link onClick={() => setIsProfileOpen(false)} href="/admin" className="block px-4 py-2 text-[0.82rem] text-text-mid hover:bg-cream hover:text-brown transition-colors">
                          Dashboard Admin
                        </Link>
                      )}
                      <Link onClick={() => setIsProfileOpen(false)} href="/akun" className="block px-4 py-2 text-[0.82rem] text-text-mid hover:bg-cream hover:text-brown transition-colors">Profil Saya</Link>
                      <Link onClick={() => setIsProfileOpen(false)} href="/akun/pesanan" className="block px-4 py-2 text-[0.82rem] text-text-mid hover:bg-cream hover:text-brown transition-colors">Pesanan</Link>
                      <button 
                        onClick={() => {
                          setIsProfileOpen(false);
                          localStorage.removeItem("tinta_tutur_cart");
                          localStorage.removeItem("tinta_tutur_wishlist");
                          signOut();
                        }} 
                        className="w-full text-left px-4 py-2 text-[0.82rem] font-medium text-red-600 hover:bg-red-50 transition-colors mt-1 border-t border-cream-dark/60"
                      >
                        Keluar
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Link href="/login" className="hidden md:inline-block bg-brown text-cream py-2 px-[22px] rounded-full text-[0.82rem] font-semibold tracking-[0.03em] transition-colors hover:bg-brown-mid ml-2">
                Login
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden flex items-center justify-center w-8 h-8 text-text-mid hover:text-brown transition-colors ml-1 focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Search Overlay/Dropdown */}
        {isSearchOpen && (
          <div className="absolute top-[68px] left-0 w-full bg-warm-white border-b border-[rgba(92,61,46,0.08)] py-6 px-6 md:px-12 shadow-sm animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="max-w-3xl mx-auto">
              <form onSubmit={handleSearch} className="relative flex items-center">
                <svg className="w-5 h-5 text-text-light absolute left-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  type="text"
                  autoFocus
                  placeholder="Cari kain tenun, tas rajut, atau pengrajin..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-cream-dark rounded-full py-3.5 pl-12 pr-4 text-[0.9rem] text-text-dark outline-none focus:border-brown-light transition-colors"
                />
                <button type="submit" className="absolute right-2 bg-brown text-white text-[0.8rem] font-semibold px-4 py-1.5 rounded-full hover:bg-brown-mid transition-colors">
                  Cari
                </button>
              </form>
            </div>
          </div>
        )}
      </nav>
      
      {/* Search Backdrop Overlay */}
      {isSearchOpen && (
        <div 
          className="fixed inset-0 top-[68px] bg-black/10 z-[90] backdrop-blur-[2px]"
          onClick={() => setIsSearchOpen(false)}
        />
      )}

      {/* Mobile Menu Slide-in Drawer */}
      <div 
        className={`fixed inset-0 bg-black/40 z-[200] backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div 
          className={`absolute top-0 right-0 w-[280px] h-full bg-warm-white shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-6 border-b border-[#5C3D2E]/10">
            <span className="font-serif text-[1.2rem] font-bold text-brown uppercase">Menu</span>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-text-mid hover:text-brown p-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto py-6 px-6 flex flex-col gap-5">
            <Link onClick={() => setIsMobileMenuOpen(false)} href="/" className="text-lg font-medium text-text-dark hover:text-brown">Home</Link>
            <Link onClick={() => setIsMobileMenuOpen(false)} href="/produk" className="text-lg font-medium text-text-dark hover:text-brown">Produk</Link>
            <Link onClick={() => setIsMobileMenuOpen(false)} href="/tentang" className="text-lg font-medium text-text-dark hover:text-brown">Tentang Kami</Link>
            <Link onClick={() => setIsMobileMenuOpen(false)} href="/cerita" className="text-lg font-medium text-text-dark hover:text-brown">Cerita</Link>
            <Link onClick={() => setIsMobileMenuOpen(false)} href="/kontak" className="text-lg font-medium text-text-dark hover:text-brown">Kontak</Link>
          </div>

          <div className="p-6 border-t border-[#5C3D2E]/10">
            {!session ? (
              <Link onClick={() => setIsMobileMenuOpen(false)} href="/login" className="block w-full text-center bg-brown text-cream py-3 rounded-full font-semibold">
                Login / Daftar
              </Link>
            ) : null /* Logged in user options are handled by profile dropdown */}
          </div>
        </div>
      </div>
    </>
  );
}
