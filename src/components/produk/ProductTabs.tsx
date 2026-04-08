"use client";
import React, { useState } from "react";

export default function ProductTabs({ description, technicalSpecs }: { description?: string, technicalSpecs?: string }) {
  const [activeTab, setActiveTab] = useState("desc");

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex gap-8 md:gap-12 border-b border-[rgba(92,61,46,0.1)] mb-10 overflow-x-auto scrollbar-hide">
        <button
          onClick={() => setActiveTab("desc")}
          className={`pb-4 border-b-2 font-semibold text-[1.1rem] transition-colors whitespace-nowrap ${
            activeTab === "desc" 
              ? "border-brown text-text-dark" 
              : "border-transparent text-text-light hover:text-brown-light"
          }`}
        >
          Deskripsi Lengkap
        </button>
        <button
          onClick={() => setActiveTab("details")}
          className={`pb-4 border-b-2 font-semibold text-[1.1rem] transition-colors whitespace-nowrap ${
            activeTab === "details"
              ? "border-brown text-text-dark"
              : "border-transparent text-text-light hover:text-brown-light"
          }`}
        >
          Spesifikasi & Detail
        </button>
        <button
          onClick={() => setActiveTab("reviews")}
          className={`pb-4 border-b-2 font-semibold text-[1.1rem] transition-colors whitespace-nowrap ${
            activeTab === "reviews"
              ? "border-brown text-text-dark"
              : "border-transparent text-text-light hover:text-brown-light"
          }`}
        >
          Ulasan Pembeli (28)
        </button>
      </div>

      {/* Content */}
      <div className="animate-in fade-in duration-500">
        {activeTab === "desc" && (
          <div className="text-[1rem] leading-[1.8] text-text-mid max-w-3xl whitespace-pre-wrap">
            {description ? description : "Deskripsi produk belum tersedia."}
          </div>
        )}

        {activeTab === "details" && (
          <div className="text-[1rem] leading-[1.8] text-text-mid max-w-3xl whitespace-pre-wrap">
            <h4 className="font-bold text-[1.2rem] text-text-dark mt-2 mb-4">Informasi Teknis</h4>
            {technicalSpecs ? (
               <ul className="list-disc pl-5 flex flex-col gap-2 mb-8">
                 {technicalSpecs.split('\n').filter(s => s.trim().length > 0).map((spec, i) => (
                   <li key={i}>{spec}</li>
                 ))}
               </ul>
            ) : (
              <p>Spesifikasi belum ditambahkan.</p>
            )}
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-16">
            <div>
              <div className="font-serif text-[4.5rem] font-bold text-brown leading-none mb-2">5.0</div>
              <div className="text-[1.4rem] text-gold mb-2">★★★★★</div>
              <div className="text-[0.95rem] text-text-mid mb-8">Berdasarkan 28 ulasan pembeli</div>
              
              <div className="flex flex-col gap-3">
                {[5, 4, 3, 2, 1].map((star) => (
                  <div key={star} className="flex items-center gap-3 text-[0.85rem] text-text-mid">
                    <span className="w-3">{star}</span>
                    <span className="text-gold">★</span>
                    <div className="flex-1 h-1.5 bg-cream-dark rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gold rounded-full transition-all duration-500" 
                        style={{ width: star === 5 ? "95%" : star === 4 ? "5%" : "0%" }} 
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button className="mt-8 w-full py-3.5 bg-cream-dark hover:bg-brown hover:text-white text-text-dark border-none rounded-full font-semibold font-sans transition-colors">
                Tulis Ulasan
              </button>
            </div>

            <div className="flex flex-col gap-10">
              {/* Dummy Review 1 */}
              <div className="border-b border-[rgba(92,61,46,0.1)] pb-10">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" alt="Sarah J." className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <span className="font-semibold text-[1rem] text-text-dark block mb-1">Sarah J.</span>
                      <span className="text-[0.8rem] text-text-light">2 Hari yang lalu</span>
                    </div>
                  </div>
                  <div className="text-[1.1rem] text-gold">★★★★★</div>
                </div>
                <p className="text-[1rem] leading-[1.7] text-text-mid mb-5">
                  Luar biasa cantik! Rajutannya sangat rapi dan rapat. Bahannya memang benar-benar terasa premium dan lembut. Membaca kartu cerita dari Rina membuat saya terharu, sukses terus untuk ekosistem Tinta Tutur!
                </p>
                <div className="flex gap-3">
                  <img src="https://images.unsplash.com/photo-1628172828464-ed285aa717e8?w=160&q=80" alt="Review photo" className="w-20 h-20 rounded-lg object-cover cursor-pointer border border-cream-dark" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
