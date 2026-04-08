"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

export default function AccountSidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const userImage = session?.user?.image || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&auto=format&fit=crop";
  const userName = session?.user?.name || "Pengguna Tinta Tutur";
  const userEmail = session?.user?.email || "Email tidak tersedia";

  // Helper to check active state
  const isActive = (path: string) => {
    if (path === "/akun" && pathname === "/akun") return true;
    if (path !== "/akun" && pathname.startsWith(path)) return true;
    return false;
  };

  const navItemClass = (path: string) => `flex items-center gap-3.5 px-7 py-[13px] text-[0.87rem] transition-all border-l-[3px] ${
    isActive(path) 
      ? "text-brown font-semibold bg-warm-white border-brown" 
      : "text-text-mid hover:text-brown border-transparent hover:bg-cream-dark"
  }`;

  return (
    <aside className="bg-cream border-r border-cream-dark py-10 md:sticky md:top-[68px] h-auto md:h-[calc(100vh-68px)] overflow-y-auto w-full">
      <div className="text-center px-7 pb-8 border-b border-cream-dark">
        <img 
          className="w-[88px] h-[88px] rounded-full object-cover border-[3px] border-brown mx-auto mb-3.5 shadow-sm" 
          src={userImage} 
          alt={userName} 
        />
        <h2 className="font-serif text-[1.15rem] font-bold text-text-dark mb-1">
          {userName}
        </h2>
        <span className="text-[0.78rem] text-text-light font-light mb-3.5 block truncate max-w-full">
          {userEmail}
        </span>
        <div className="inline-flex items-center gap-1.5 bg-sage text-white px-3.5 py-1.5 rounded-full text-[0.68rem] font-semibold tracking-[0.06em]">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          Pendukung Setia
        </div>
      </div>
      
      <ul className="py-5 list-none">
        <li>
          <Link href="/akun" className={navItemClass("/akun")}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            Profil Saya
          </Link>
        </li>
        <li>
          <Link href="/akun/pesanan" className={navItemClass("/akun/pesanan")}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            Pesanan Saya
          </Link>
        </li>
        <li>
          <Link href="/akun/wishlist" className={navItemClass("/akun/wishlist")}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            Wishlist
          </Link>
        </li>
        <li>
          <Link href="/akun/ulasan" className={navItemClass("/akun/ulasan")}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            Ulasan Saya
          </Link>
        </li>
        <li><div className="h-px bg-cream-dark mx-7 my-2"></div></li>
        <li>
          <Link href="/akun/alamat" className={navItemClass("/akun/alamat")}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            Alamat
          </Link>
        </li>
        <li>
          <Link href="/akun/keamanan" className={navItemClass("/akun/keamanan")}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            Keamanan
          </Link>
        </li>
        <li>
          <Link href="/akun/pengaturan" className={navItemClass("/akun/pengaturan")}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
              <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
            Pengaturan
          </Link>
        </li>
        <li><div className="h-px bg-cream-dark mx-7 my-2"></div></li>
        <li>
          <button onClick={() => {
            localStorage.removeItem("tinta_tutur_cart");
            localStorage.removeItem("tinta_tutur_wishlist");
            signOut({ callbackUrl: "/login" });
          }} className="w-full text-left flex items-center gap-3.5 px-7 py-[13px] text-text-light text-[0.87rem] hover:text-[#c0392b] border-l-[3px] border-transparent transition-all">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Keluar
          </button>
        </li>
      </ul>
    </aside>
  );
}
