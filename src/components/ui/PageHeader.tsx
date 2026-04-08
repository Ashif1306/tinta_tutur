import Link from "next/link";
import React from "react";

interface PageHeaderProps {
  title: string;
  description: string;
  imageSrc: string;
  breadcrumbCurrent: string;
}

export default function PageHeader({
  title,
  description,
  imageSrc,
  breadcrumbCurrent,
}: PageHeaderProps) {
  return (
    <div className="mt-[68px] relative h-[340px] w-full overflow-hidden bg-cream-dark">
      <img
        src={imageSrc}
        alt={title}
        className="w-full h-full object-cover object-[center_40%] brightness-[0.68] saturate-[1.1]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(30,15,5,0.65)_0%] via-[rgba(30,15,5,0.35)_50%] to-transparent" />
      <div className="absolute inset-0 flex flex-col justify-center max-w-7xl mx-auto w-full px-6 md:px-12">
        <div className="flex items-center gap-2 mb-3.5">
          <Link
            href="/"
            className="text-[0.78rem] font-medium text-white/60 tracking-[0.04em] transition-colors hover:text-white/90"
          >
            Home
          </Link>
          <span className="text-[0.7rem] text-white/35">›</span>
          <span className="text-[0.78rem] font-medium text-white/90 tracking-[0.04em]">
            {breadcrumbCurrent}
          </span>
        </div>
        <h1 className="font-serif text-[3.6rem] font-bold tracking-[-0.02em] text-white leading-[1.1] mb-3 [text-shadow:0_2px_20px_rgba(0,0,0,0.25)]">
          {title}
        </h1>
        <p className="text-[1rem] font-light text-white/75 tracking-[0.02em] max-w-[560px] leading-[1.7]">
          {description}
        </p>
      </div>
    </div>
  );
}
