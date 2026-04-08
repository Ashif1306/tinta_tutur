"use client";

import { useSession } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import AccountSidebar from "./AccountSidebar";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const { status } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Redirect if not authenticated (only trigger when fully loaded and unauthenticated)
    if (status === "unauthenticated") {
      router.push(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
    }
  }, [status, router, pathname]);

  if (status === "loading" || status === "unauthenticated") {
    return (
      <div className="min-h-screen pt-[68px] flex flex-col justify-center items-center bg-warm-white">
        <div className="w-8 h-8 border-4 border-brown/20 border-t-brown rounded-full animate-spin mb-4"></div>
        <p className="text-text-mid font-medium text-[0.9rem]">Memuat data akun...</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto w-full pt-[68px] grid grid-cols-1 md:grid-cols-[280px_1fr] min-h-screen bg-warm-white text-text-dark font-sans">
      <AccountSidebar />
      <div className="md:max-h-[calc(100vh-68px)] md:overflow-y-auto">
        <main className="p-6 md:p-[40px_48px_80px]">
          {children}
        </main>
      </div>
    </div>
  );
}
