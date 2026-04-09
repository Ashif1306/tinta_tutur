"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface Slide {
  image: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
}

interface HeroSectionProps {
  slides?: Slide[];
}

const defaultSlides: Slide[] = [
  {
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=85&auto=format&fit=crop",
    title: "Setiap Karya\nPunya Cerita",
    subtitle: "Setiap produk membawa kisah, proses, dan makna dari pembuatnya",
    ctaText: "Jelajahi Produk",
    ctaLink: "/produk"
  }
];

export default function HeroSection({ slides = defaultSlides }: HeroSectionProps) {
  const [current, setCurrent] = useState(0);
  const activeSlides = slides && slides.length > 0 ? slides : defaultSlides;

  useEffect(() => {
    if (activeSlides.length <= 1) return;
    
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % activeSlides.length);
    }, 6000);
    
    return () => clearInterval(timer);
  }, [activeSlides.length]);

  return (
    <section className="relative w-full h-[100svh] min-h-[500px] md:min-h-[680px] max-h-[860px] flex items-center justify-center overflow-hidden bg-[#1a1a1a]">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Background Image */}
          <img
            src={activeSlides[current].image}
            alt="Hero Background"
            className="absolute inset-0 w-full h-full object-cover object-[center_30%] brightness-[0.78] saturate-[1.1]"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(20,10,5,0.18)] via-[rgba(20,10,5,0.48)] to-[rgba(20,10,5,0.62)]" />
          
          {/* Vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(10,5,2,0.45)_100%)]" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 text-center max-w-[860px] px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <p className="font-sans text-[0.75rem] font-medium tracking-[0.22em] uppercase text-white/65 mb-6">
              Karya Nusantara · Tinta Tutur
            </p>
            <h1 className="font-serif text-[3.2rem] sm:text-[4.5rem] md:text-[5.5rem] font-bold leading-[1.1] tracking-[-0.02em] text-white mb-6 [text-shadow:0_2px_32px_rgba(0,0,0,0.28)] whitespace-pre-line">
              {activeSlides[current].title.replace(/\\n/g, '\n')}
            </h1>
            <p className="font-sans text-[0.95rem] md:text-[1.1rem] font-light leading-[1.6] md:leading-[1.7] text-white/[0.82] mb-11 tracking-[0.01em] max-w-[600px] mx-auto">
              {activeSlides[current].subtitle}
            </p>
            <Link
              href={activeSlides[current].ctaLink}
              className="inline-block bg-cream text-brown py-[15px] px-10 rounded-full font-sans text-[0.9rem] font-semibold tracking-[0.04em] transition-all duration-250 shadow-[0_4px_24px_rgba(0,0,0,0.22)] hover:bg-white hover:-translate-y-[2px] hover:shadow-[0_8px_32px_rgba(0,0,0,0.28)]"
            >
              {activeSlides[current].ctaText}
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slider Indicators */}
      {activeSlides.length > 1 && (
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {activeSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-1 rounded-full transition-all duration-500 ${
                current === idx ? "w-10 bg-cream" : "w-5 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
