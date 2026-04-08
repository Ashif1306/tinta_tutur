import Navbar from "@/components/layout/Navbar";
import FooterWrapper from "@/components/layout/FooterWrapper";
import { StorefrontProviders } from "@/contexts/StorefrontProviders";

export default function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <StorefrontProviders>
      <Navbar />
      <main className="flex-grow min-h-screen">{children}</main>
      <FooterWrapper />
    </StorefrontProviders>
  );
}
