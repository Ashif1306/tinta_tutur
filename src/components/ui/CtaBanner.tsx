import Link from "next/link";
import React from "react";

interface CtaBannerProps {
  title: React.ReactNode;
  description?: string;
  eyebrow: string;
  buttonText?: string;
  buttonLink?: string;
  imageSrc: string;
  heightClass?: string;
  containerClass?: string;
}

export default function CtaBanner({
  title,
  description,
  eyebrow,
  buttonText = "Jelajahi Produk",
  buttonLink = "/produk",
  imageSrc,
  heightClass = "h-[440px]",
  containerClass = "mx-6 md:mx-[72px] rounded-[28px]",
}: CtaBannerProps) {
  return (
    <div className={`relative ${heightClass} w-full overflow-hidden ${containerClass}`}>
      <img
        src={imageSrc}
        alt=""
        className="w-full h-full object-cover object-[center_50%] brightness-[0.62] saturate-[1.1]"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[rgba(30,15,5,0.68)] to-[rgba(30,15,5,0.3)]" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 md:px-12 max-w-7xl mx-auto w-full">
        <p className="text-[0.72rem] font-semibold tracking-[0.22em] uppercase text-white/60 mb-5">
          {eyebrow}
        </p>
        <h2 className="font-serif text-[3.2rem] font-bold tracking-[-0.02em] text-white leading-[1.15] mb-4 max-w-[640px] [text-shadow:0_2px_20px_rgba(0,0,0,0.3)]">
          {title}
        </h2>
        {description && (
          <p className="text-[1rem] font-light text-white/72 mb-9 max-w-[520px] leading-[1.7]">
            {description}
          </p>
        )}
        <Link
          href={buttonLink}
          className="inline-block bg-cream text-brown py-[15px] px-[38px] rounded-full text-[0.9rem] font-semibold tracking-[0.04em] transition-all duration-250 shadow-[0_4px_24px_rgba(0,0,0,0.18)] hover:bg-white hover:-translate-y-[2px] hover:shadow-[0_8px_32px_rgba(0,0,0,0.25)]"
        >
          {buttonText}
        </Link>
      </div>
    </div>
  );
}
