import Link from "next/link";
import { prisma } from "@/lib/prisma";

interface StorySectionProps {
  featuredStoryId?: string | null;
}

export default async function StorySection({ featuredStoryId }: StorySectionProps) {
  // Fetch the story if ID is provided
  let story = null;
  if (featuredStoryId) {
    story = await prisma.story.findUnique({
      where: { id: featuredStoryId },
    });
  }

  // Fallback data if no story found
  const displayStory = story || {
    title: "Benang Masa Lalu, Tenunan Masa Depan",
    excerpt: "Di sudut kecil Sumba Timur, Sri Maria duduk setiap pagi sebelum matahari penuh. Jari-jarinya yang terampil merajut benang pewarna alami menjadi kain tenun yang bukan sekadar pakaian — melainkan doa, identitas, dan warisan.",
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=800&q=85&auto=format&fit=crop",
    author: "Sri Maria",
    category: "Penenun Sumba · NTT",
    id: "#"
  };

  return (
    <section className="bg-cream py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-2 gap-[72px] items-center">
        {/* Image */}
        <div className="relative rounded-3xl overflow-hidden h-[540px]">
          <img
            src={displayStory.image}
            alt={displayStory.author}
            className="w-full h-full object-cover object-[center_top]"
          />
          <span className="absolute top-5 left-5 bg-[rgba(250,247,242,0.9)] backdrop-blur-[8px] px-[14px] py-[6px] rounded-full text-[0.7rem] font-semibold tracking-[0.15em] uppercase text-brown">
            Featured Story
          </span>
        </div>

        {/* Content */}
        <div>
          <span className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-sage mb-3 block">
            Kisah Pengrajin
          </span>
          <span className="font-serif text-[6rem] leading-[0.6] text-sage-light block mb-4 opacity-50">
            &ldquo;
          </span>
          <h2 className="font-serif text-[2.8rem] font-bold leading-[1.15] tracking-[-0.02em] text-text-dark mb-6">
            {displayStory.title}
          </h2>
          <p className="text-[0.95rem] leading-[1.85] text-text-mid font-light mb-9">
            {displayStory.excerpt}
          </p>

          {/* Creator */}
          <div className="flex items-center gap-[14px] mb-9">
            <div className="w-12 h-12 rounded-full bg-cream-dark overflow-hidden border-2 border-cream-dark shadow-sm">
               <img
                src={displayStory.image} // Reusing story image for simplicity if no author image
                alt={displayStory.author}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="font-semibold text-[0.9rem] text-text-dark block">
                {displayStory.author}
              </span>
              <span className="text-[0.78rem] text-text-light">
                {displayStory.category}
              </span>
            </div>
          </div>

          <Link
            href={displayStory.id === "#" ? "/cerita" : `/cerita/${displayStory.id}`}
            className="inline-flex items-center gap-[10px] bg-brown text-cream py-[14px] px-8 rounded-full text-[0.87rem] font-semibold tracking-[0.03em] transition-all hover:bg-brown-mid hover:-translate-y-[1px]"
          >
            Baca Cerita
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
