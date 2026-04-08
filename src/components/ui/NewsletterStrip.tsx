import React from "react";

interface NewsletterStripProps {
  eyebrow?: string;
  title: React.ReactNode;
}

export default function NewsletterStrip({
  eyebrow = "Tetap Terhubung",
  title,
}: NewsletterStripProps) {
  return (
    <section className="bg-cream py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col md:flex-row items-center justify-between gap-10">
        <div>
          <span className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-sage mb-2 block">
            {eyebrow}
          </span>
          <h2 className="font-serif text-[1.8rem] font-bold tracking-[-0.02em] text-text-dark leading-[1.2]">
            {title}
          </h2>
        </div>
        <div className="flex gap-[10px] items-center shrink-0 w-full md:w-auto">
          <input
            className="w-full md:w-[300px] bg-warm-white border-[1.5px] border-cream-dark rounded-full py-[13px] px-[22px] text-[0.87rem] text-text-dark outline-none transition-colors placeholder:text-text-light focus:border-brown-light"
            type="email"
            placeholder="Masukkan email kamu..."
          />
          <button className="bg-brown text-cream border-none rounded-full py-[13px] px-[28px] text-[0.87rem] font-semibold tracking-[0.04em] cursor-pointer transition-colors whitespace-nowrap hover:bg-brown-mid">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
}
