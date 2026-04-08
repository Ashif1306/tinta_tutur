export default function TestimonialSection() {
  return (
    <section className="bg-cream py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full text-center">
      {/* Quote icon */}
      <svg
        className="w-10 h-10 mx-auto mb-7 text-sage opacity-50"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
      </svg>

      {/* Stars */}
      <div className="flex justify-center gap-[3px] mb-7">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-gold text-[1.2rem]">
            ★
          </span>
        ))}
      </div>

      {/* Quote */}
      <blockquote className="font-serif text-[1.85rem] font-normal italic leading-[1.55] text-text-dark max-w-[760px] mx-auto mb-9 tracking-[-0.01em]">
        &ldquo;Membeli produk di Tinta Tutur terasa seperti membeli bagian dari
        jiwa seseorang. Saya bisa merasakan dedikasi dan cinta yang dituangkan
        ke dalam setiap jahitan kain tenun saya.&rdquo;
      </blockquote>

      {/* Author */}
      <div className="flex items-center justify-center gap-[14px]">
        <img
          src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80&auto=format&fit=crop"
          alt="Anisah"
          className="w-[52px] h-[52px] rounded-full object-cover border-2 border-cream-dark"
        />
        <div className="text-left">
          <span className="font-semibold text-[0.92rem] text-text-dark block">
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
