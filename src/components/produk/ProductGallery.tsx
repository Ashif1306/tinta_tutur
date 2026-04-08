"use client";
import React, { useState } from "react";

interface ProductGalleryProps {
  images: string[];
}

export default function ProductGallery({ images }: ProductGalleryProps) {
  const [activeImg, setActiveImg] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="w-full h-[400px] md:h-[600px] rounded-[20px] overflow-hidden relative bg-cream">
        <span className="absolute top-5 left-5 bg-sage text-white px-3.5 py-1.5 rounded-full text-[0.75rem] font-bold tracking-[0.1em] uppercase z-10">
          Story Included
        </span>
        <img
          src={images[activeImg]}
          alt="Product Thumbnail"
          className="w-full h-full object-cover transition-opacity duration-300"
        />
      </div>

      {/* Thumbnails */}
      <div className="flex flex-row gap-3 w-full overflow-x-auto pb-2 scrollbar-none">
        {images.map((img, idx) => (
          <div
            key={idx}
            onClick={() => setActiveImg(idx)}
            className={`w-[90px] h-[90px] rounded-xl overflow-hidden cursor-pointer border-2 transition-all shrink-0 ${
              activeImg === idx ? "border-brown" : "border-transparent opacity-70 hover:opacity-100"
            }`}
          >
            <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
