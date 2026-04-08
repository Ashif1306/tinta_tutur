import PageHeader from "@/components/ui/PageHeader";
import FeaturedStorySection from "@/components/cerita/FeaturedStorySection";
import StoryGridSection from "@/components/cerita/StoryGridSection";
import QuoteSection from "@/components/cerita/QuoteSection";
import CtaBanner from "@/components/ui/CtaBanner";
import NewsletterStrip from "@/components/ui/NewsletterStrip";
import SectionDivider from "@/components/ui/SectionDivider";

export const metadata = {
  title: "Cerita – Tinta Tutur",
  description: "Mengenal lebih dekat para penyandang tunagrahita yang menuangkan semangat, kreativitas, dan ketulusan ke dalam setiap karya tangan mereka.",
};

export default function CeritaPage() {
  return (
    <>
      <PageHeader
        title="Cerita di Balik Karya"
        description="Mengenal lebih dekat para penyandang tunagrahita yang menuangkan semangat, kreativitas, dan ketulusan ke dalam setiap karya tangan mereka."
        imageSrc="https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1600&q=85&auto=format&fit=crop"
        breadcrumbCurrent="Cerita"
      />

      <FeaturedStorySection />

      <SectionDivider />

      <StoryGridSection />

      <SectionDivider />

      <QuoteSection />

      <div className="h-12" />

      <CtaBanner
        eyebrow="Dukung Ekonomi Inklusif"
        title={
          <>
            Setiap Pembelian<br />Menulis Cerita Baru
          </>
        }
        imageSrc="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1400&q=85&auto=format&fit=crop"
      />

      <div className="h-12" />

      <SectionDivider />

      <NewsletterStrip
        eyebrow="Jangan lewatkan"
        title={
          <>
            Cerita baru setiap minggu.<br />Jadilah yang pertama membaca.
          </>
        }
      />
    </>
  );
}
