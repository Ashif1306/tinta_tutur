import React from "react";

export default function QuoteSection() {
  return (
    <section className="bg-cream py-24 text-center">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <svg
          className="w-10 h-10 mx-auto mb-7 text-sage opacity-50"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
        <blockquote className="font-serif text-[1.85rem] font-normal italic text-text-dark leading-[1.55] max-w-[760px] mx-auto mb-9 tracking-[-0.01em]">
          "Saat saya membaca cerita Rina yang membuat tas rajut ini, saya langsung tersentuh. Membeli di Tinta Tutur bukan sekadar belanja — saya merasa ikut mendukung kemandirian seseorang yang luar biasa."
        </blockquote>
        <div className="flex items-center justify-center gap-3.5">
          <img
            src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80&auto=format&fit=crop"
            alt="Anisah"
            className="w-[52px] h-[52px] rounded-full object-cover border-2 border-cream-dark flex-shrink-0"
          />
          <div className="text-left">
            <span className="block font-semibold text-[0.92rem] text-text-dark">
              Anisah
            </span>
            <span className="text-[0.78rem] text-text-light">
              Jakarta · Pembeli Setia
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
