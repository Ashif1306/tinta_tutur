import Link from "next/link";
import React from "react";
import { prisma } from "@/lib/prisma";

export default async function StoryGridSection() {
  const dbStories = await prisma.story.findMany({
    orderBy: { createdAt: "desc" },
  });

  // If there are no stories in DB, we could optionally provide defaults,
  // but let's map what we have in the DB:
  const stories = dbStories.map((s: { id: string; image: string; author: string; date: string; title: string; excerpt: string; category: string }) => ({
    id: s.id,
    img: s.image,
    authorImage: "https://ui-avatars.com/api/?name=" + encodeURIComponent(s.author) + "&background=5C3D2E&color=fff", // fallback avatar
    authorName: s.author,
    date: s.date,
    title: s.title,
    excerpt: s.excerpt,
    readTime: "5 menit baca",
    likes: Math.floor(Math.random() * 200) + 50, // simulated
    badges: [{ label: s.category, type: "cat" }]
  }));

  return (
    <section className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="flex justify-between items-end mb-12 flex-wrap gap-6">
          <div>
            <span className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-sage mb-3 block">
              Jelajahi Kisah
            </span>
            <h2 className="font-serif text-[2.4rem] font-bold tracking-[-0.02em] text-text-dark leading-[1.2]">
              Semua Cerita
            </h2>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button className="py-2 px-[22px] rounded-full text-[0.83rem] font-medium border-[1.5px] border-brown bg-brown text-cream transition-colors">
              Semua
            </button>
            <button className="py-2 px-[22px] rounded-full text-[0.83rem] font-medium border-[1.5px] border-cream-dark text-text-mid bg-transparent transition-colors hover:border-brown-light hover:text-brown">
              Proses Kreatif
            </button>
            <button className="py-2 px-[22px] rounded-full text-[0.83rem] font-medium border-[1.5px] border-cream-dark text-text-mid bg-transparent transition-colors hover:border-brown-light hover:text-brown">
              Profil Kreator
            </button>
            <button className="py-2 px-[22px] rounded-full text-[0.83rem] font-medium border-[1.5px] border-cream-dark text-text-mid bg-transparent transition-colors hover:border-brown-light hover:text-brown">
              Kemandirian
            </button>
            <button className="py-2 px-[22px] rounded-full text-[0.83rem] font-medium border-[1.5px] border-cream-dark text-text-mid bg-transparent transition-colors hover:border-brown-light hover:text-brown">
              Inspirasi
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {stories.map((story: any, idx: number) => (
            <div
              key={idx}
              className="bg-cream rounded-3xl overflow-hidden transition-all duration-300 cursor-pointer group hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(92,61,46,0.13)]"
            >
              <div className="relative h-[240px] overflow-hidden">
                <img
                  src={story.img}
                  alt={story.authorName}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3.5 left-3.5 flex gap-2">
                  {story.badges.map((b: any, i: number) => (
                    <span
                      key={i}
                      className={`px-[11px] py-1 rounded-full text-[0.63rem] font-bold uppercase tracking-[0.08em] ${
                        b.type === "cat" ? "bg-sage text-white" : "bg-gold text-white"
                      }`}
                    >
                      {b.label}
                    </span>
                  ))}
                </div>
                <span className="absolute bottom-3.5 right-3.5 bg-[rgba(250,247,242,0.9)] backdrop-blur-[6px] px-3 py-1 rounded-full text-[0.68rem] font-semibold text-brown tracking-[0.04em]">
                  {story.readTime}
                </span>
              </div>
              <div className="p-6 pb-7">
                <div className="flex items-center gap-2.5 mb-3.5">
                  <img
                    src={story.authorImage}
                    alt=""
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-[0.78rem] font-medium text-text-mid">
                    {story.authorName}
                  </span>
                  <span className="text-[0.72rem] text-text-light ml-auto">
                    {story.date}
                  </span>
                </div>
                <h3 className="font-serif text-[1.2rem] font-bold text-text-dark leading-[1.35] mb-2.5 line-clamp-2">
                  {story.title}
                </h3>
                <p className="text-[0.87rem] font-light text-text-mid leading-[1.75] line-clamp-3">
                  {story.excerpt}
                </p>
                <div className="flex items-center justify-between mt-4 border-t border-cream-dark pt-4">
                  <Link
                    href="#"
                    className="flex items-center gap-1.5 text-[0.82rem] font-semibold text-brown tracking-[0.03em] group/link"
                  >
                    Baca Selengkapnya
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                  <span className="flex items-center gap-1.5 text-[0.78rem] text-text-light">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="w-3.5 h-3.5"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                    {story.likes}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
