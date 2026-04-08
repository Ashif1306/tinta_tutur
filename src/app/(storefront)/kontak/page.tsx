import PageHeader from "@/components/ui/PageHeader";
import ContactFormSection from "@/components/kontak/ContactFormSection";
import MapSection from "@/components/kontak/MapSection";
import FaqSection from "@/components/kontak/FaqSection";
import CtaBanner from "@/components/ui/CtaBanner";
import NewsletterStrip from "@/components/ui/NewsletterStrip";
import SectionDivider from "@/components/ui/SectionDivider";

export const metadata = {
  title: "Kontak – Tinta Tutur",
  description: "Punya pertanyaan mengenai produk, pemesanan, atau ingin berkolaborasi? Jangan ragu untuk menghubungi kami.",
};

export default function KontakPage() {
  return (
    <>
      <PageHeader
        title="Hubungi Kami"
        description="Punya pertanyaan mengenai produk, pemesanan, atau ingin berkolaborasi? Jangan ragu untuk menghubungi kami."
        imageSrc="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&q=85&auto=format&fit=crop"
        breadcrumbCurrent="Kontak"
      />

      <ContactFormSection />

      <MapSection />

      <SectionDivider />

      <FaqSection />

      <div className="h-12" />

      <CtaBanner
        eyebrow="Mulai Langkah Pertama"
        title={
          <>
            Bersama Kita Wujudkan<br />Ekonomi yang Inklusif
          </>
        }
        imageSrc="https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1400&q=85&auto=format&fit=crop"
        heightClass="h-[380px]"
      />

      <div className="h-12" />

      <SectionDivider />

      <NewsletterStrip
        eyebrow="Dapatkan Info Terbaru"
        title={
          <>
            Kabar terbaru dan inspirasi,<br />langsung di inbox Anda.
          </>
        }
      />
    </>
  );
}
