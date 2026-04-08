"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

export default function FooterWrapper() {
  const pathname = usePathname();

  // Hide footer on specific routes
  if (pathname === "/login") {
    return null;
  }

  return <Footer />;
}
