"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
      {/* Decorative Ink Element */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 0.1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="absolute inset-0 pointer-events-none flex items-center justify-center -z-10"
      >
        <div className="w-[500px] h-[500px] bg-gold rounded-full blur-[120px]" />
      </motion.div>

      <div className="max-w-2xl w-full space-y-8 relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-[120px] md:text-[180px] font-serif font-bold text-brown leading-none tracking-tighter opacity-20">
            404
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="space-y-4"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-text-dark">
            Tinta Kami Terhenti Sejenak...
          </h2>
          <p className="text-lg text-text-mid max-w-md mx-auto leading-relaxed">
            Maaf, sepertinya halaman yang Anda cari belum sempat ditulis atau telah dipindahkan ke bab lain.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
        >
          <Link
            href="/"
            className="group flex items-center gap-2 px-8 py-3.5 bg-brown text-warm-white rounded-full font-medium transition-all hover:bg-brown-dark hover:shadow-xl hover:-translate-y-1 active:scale-95"
          >
            <Home size={18} className="transition-transform group-hover:scale-110" />
            <span>Kembali ke Beranda</span>
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="group flex items-center gap-2 px-8 py-3.5 border-2 border-brown/20 text-text-dark rounded-full font-medium transition-all hover:bg-brown/5 hover:border-brown/40 active:scale-95"
          >
            <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
            <span>Halaman Sebelumnya</span>
          </button>
        </motion.div>

        {/* Decorative Quote or Sign-off */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1, duration: 1 }}
          className="pt-16 italic text-text-light font-serif"
        >
          "Setiap karya punya cerita, dan ini hanyalah coretan sementara."
        </motion.div>
      </div>
    </div>
  );
}
