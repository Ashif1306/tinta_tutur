import PageHeader from "@/components/ui/PageHeader";
import AboutIntroSection from "@/components/tentang/AboutIntroSection";
import VisiMisiSection from "@/components/tentang/VisiMisiSection";
import ImpactSection from "@/components/tentang/ImpactSection";
import ValuesSection from "@/components/home/ValuesSection"; // Reused from homepage
import TimelineSection from "@/components/tentang/TimelineSection";
import TeamSection from "@/components/tentang/TeamSection";
import CtaBanner from "@/components/ui/CtaBanner";
import NewsletterStrip from "@/components/ui/NewsletterStrip";
import SectionDivider from "@/components/ui/SectionDivider";

export const metadata = {
  title: "Tentang Kami – Tinta Tutur",
  description: "Mengenal lebih dekat misi, visi, dan kisah di balik Tinta Tutur — platform yang mengangkat karya dan cerita penyandang tunagrahita.",
};

export default function TentangKamiPage() {
  return (
    <>
      <PageHeader
        title="Tentang Kami"
        description="Mengenal lebih dekat misi, visi, dan kisah di balik Tinta Tutur — platform yang mengangkat karya dan cerita penyandang tunagrahita."
        imageSrc="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1600&q=85&auto=format&fit=crop"
        breadcrumbCurrent="Tentang Kami"
      />

      <AboutIntroSection />

      <SectionDivider />

      <VisiMisiSection />

      <SectionDivider />

      <ImpactSection />

      <SectionDivider />

      <ValuesSection />

      <SectionDivider />

      <TimelineSection />

      <div className="h-12" />

      <CtaBanner
        eyebrow="Bergabung Bersama Kami"
        title={
          <>
            Setiap Pembelian<br />Adalah Dukungan
          </>
        }
        description="Dengan berbelanja di Tinta Tutur, kamu turut mendukung kemandirian ekonomi dan kreativitas penyandang tunagrahita di seluruh Indonesia."
        imageSrc="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&q=85&auto=format&fit=crop"
      />

      <div className="h-12" />

      <TeamSection />

      <SectionDivider />

      <NewsletterStrip
        eyebrow="Tetap Terhubung"
        title={
          <>
            Ikuti perjalanan kami.<br />Dengarkan cerita pengrajin.
          </>
        }
      />
    </>
  );
}
