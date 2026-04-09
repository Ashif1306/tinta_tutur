"use client";
import React, { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { useRouter } from "next/navigation";

interface ProductContentProps {
  productId?: string;
  image?: string;
  basePrice?: number;
  name?: string;
  price?: string;
  category?: any;
  creator?: string;
  description?: string;
  variantGroups?: {title: string, options: string[]}[];
  benefits?: string[];
  shareText?: string;
  socialPlatforms?: string[];
}

export default function ProductContent({
  productId = "dummy-id",
  image = "",
  basePrice = 450000,
  name = "Teega Crochet Premium Bundle Box",
  price = "Rp 450.000",
  category = "Kerajinan Rajut",
  creator = "Teega Crochet",
  description = "Set bundle premium ini terdiri dari satu tas rajut eksklusif dan satu boneka amigurumi kelinci. Dibuat dengan benang katun bambu yang lembut dan durabel, dirajut secara manual selama 45 jam oleh pengrajin tunagrahita dengan ketelitian tinggi.",
  variantGroups = [],
  benefits = [],
  shareText = "Bagikan produk ini",
  socialPlatforms = ["facebook", "twitter", "whatsapp"],
}: ProductContentProps) {
  const [quantity, setQuantity] = useState(1);
  const [activeVariants, setActiveVariants] = useState<Record<string, number>>({});
  const { addToCart } = useCart();
  const router = useRouter();
  const [isAdding, setIsAdding] = useState(false);
  
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Tautan produk berhasil disalin!");
  };

  const handleQtyChange = (type: "inc" | "dec") => {
    if (type === "dec" && quantity > 1) setQuantity(quantity - 1);
    if (type === "inc") setQuantity(quantity + 1);
  };

  const getResolvedVariantNames = () => {
    if (!variantGroups || variantGroups.length === 0) return undefined;
    const resolved: Record<string, string> = {};
    variantGroups.forEach(vg => {
      const selectedIndex = activeVariants[vg.title] || 0;
      resolved[vg.title] = vg.options[selectedIndex];
    });
    return resolved;
  };

  const handleAddToCart = () => {
    setIsAdding(true);
    const variants = getResolvedVariantNames();
    const cartItemId = variants 
      ? `${productId}-${Object.values(variants).join("-")}` 
      : productId;

    addToCart({
      id: cartItemId,
      productId,
      name,
      price: basePrice,
      image,
      creator,
      category,
      quantity,
      selectedVariants: variants
    });

    setTimeout(() => {
      setIsAdding(false);
    }, 600);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/keranjang");
  };

  return (
    <div>
      <span className="text-[0.8rem] font-semibold tracking-[0.18em] uppercase text-sage mb-3 inline-block">
        {category && typeof category === 'object' ? (category as any)?.name : category}
      </span>
      <h1 className="font-serif text-[2.2rem] md:text-[2.8rem] font-bold leading-[1.15] text-text-dark mb-4 tracking-[-0.02em]">
        {name}
      </h1>

      
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-sage-light text-white flex items-center justify-center font-bold text-[0.9rem]">
          {creator.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <div className="font-semibold text-[0.95rem] text-text-dark block">{creator}</div>
          <div className="text-[0.85rem] text-text-light">Indonesia</div>
        </div>
      </div>

      <div className="flex items-end justify-between border-b border-[rgba(92,61,46,0.1)] pb-6 mb-6">
        <div className="text-[2.2rem] font-bold text-brown leading-none">
          {price}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[1.2rem] text-gold tracking-widest">★★★★★</span>
          <span className="font-semibold text-[0.9rem] text-text-dark">5.0</span>
          <span className="text-[0.85rem] text-text-light underline cursor-pointer hover:text-brown">
            (28 Ulasan)
          </span>
        </div>
      </div>

      {/* Options */}
      {variantGroups && variantGroups.length > 0 && (
        <div className="mb-8 flex flex-col gap-5">
          {variantGroups.map((vg, gIdx) => (
            <div key={gIdx}>
              <span className="text-[0.85rem] font-semibold text-text-dark mb-3 block">
                Pilihan {vg.title}:
              </span>
              <div className="flex flex-wrap gap-3">
                {vg.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveVariants(prev => ({ ...prev, [vg.title]: idx }))}
                    className={`px-5 py-2.5 rounded-lg border text-[0.9rem] font-medium transition-all ${
                      (activeVariants[vg.title] || 0) === idx
                        ? "bg-brown text-white border-brown"
                        : "bg-cream text-text-mid border-[rgba(92,61,46,0.1)] hover:border-brown-light"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col gap-3 mb-6">
        <div className="flex gap-3 items-stretch h-[52px]">
          <div className="flex items-center border border-[rgba(92,61,46,0.1)] rounded-full bg-cream overflow-hidden">
            <button onClick={() => handleQtyChange("dec")} className="w-[48px] h-full flex items-center justify-center text-[1.2rem] text-text-dark hover:bg-white transition-colors">-</button>
            <input type="text" value={quantity} readOnly className="w-10 h-full border-none bg-transparent text-center font-semibold text-[1rem] text-text-dark outline-none" />
            <button onClick={() => handleQtyChange("inc")} className="w-[48px] h-full flex items-center justify-center text-[1.2rem] text-text-dark hover:bg-white transition-colors">+</button>
          </div>
          <button 
            onClick={handleAddToCart}
            className={`flex-1 ${isAdding ? 'bg-sage' : 'bg-brown hover:bg-brown-mid'} text-white border-none rounded-full font-semibold text-[0.95rem] tracking-[0.02em] transition-colors flex items-center justify-center gap-2`}
          >
            {isAdding ? (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                Ditambahkan!
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 01-8 0"/>
                </svg>
                Tambah ke Keranjang
              </>
            )}
          </button>
        </div>
        <button 
          onClick={handleBuyNow}
          className="w-full h-[52px] bg-transparent text-text-dark border-[1.5px] border-text-dark rounded-full font-semibold text-[0.95rem] tracking-[0.02em] transition-all hover:bg-text-dark hover:text-white"
        >
          Beli Langsung
        </button>
      </div>

      {/* Features */}
      {benefits && benefits.length > 0 && (
        <div className="flex flex-col gap-3 mb-8">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="flex items-start gap-3 text-[0.85rem] text-text-mid leading-[1.5]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-sage mt-0.5 shrink-0"><path d="M20 6L9 17l-5-5"/></svg>
              <span>{benefit}</span>
            </div>
          ))}
        </div>
      )}

      {/* Share */}
      <div className="flex items-center gap-4 border-t border-[rgba(92,61,46,0.1)] pt-6">
        <span className="text-[0.75rem] font-semibold tracking-[0.1em] uppercase text-text-light">
          {shareText || "Bagikan produk ini"}
        </span>
        <div className="flex gap-3">
          {socialPlatforms && socialPlatforms.includes("whatsapp") && (
            <button className="w-9 h-9 rounded-full border border-[rgba(92,61,46,0.1)] bg-cream flex items-center justify-center text-text-mid transition-all hover:bg-brown hover:text-white hover:border-brown">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M12.031 0H12C5.373 0 0 5.373 0 12c0 2.115.556 4.103 1.537 5.861L.484 24l6.305-1.654A11.937 11.937 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12.031 0zm3.902 17.15c-.198.558-1.15.105-1.6.013-.48-.098-1.286-.299-2.22-.647-1.428-.535-3-1.62-4.107-2.723-1.11-1.1-1.85-2.215-2.195-2.8-.344-.585-.436-1.171-.237-1.637.199-.465.719-.894 1.157-1.295.127-.116.27-.145.4-.145.16 0 .285.015.4.03.114.015.263-.045.412.316.148.361.503 1.233.548 1.323.045.09.075.195.015.316-.06.12-.09.195-.18.3-.09.105-.195.24-.27.33-.09.105-.195.226-.075.436.12.21.534.887 1.144 1.432.788.705 1.458.917 1.668 1.022.21.105.33.09.45-.045.12-.135.518-.6.654-.81.135-.21.27-.18.465-.105.195.075 1.233.587 1.443.692.21.105.353.165.405.256.052.09.052.525-.145 1.083z"/></svg>
            </button>
          )}
          {socialPlatforms && socialPlatforms.includes("facebook") && (
            <button className="w-9 h-9 rounded-full border border-[rgba(92,61,46,0.1)] bg-cream flex items-center justify-center text-text-mid transition-all hover:bg-brown hover:text-white hover:border-brown">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </button>
          )}
          {socialPlatforms && socialPlatforms.includes("twitter") && (
            <button className="w-9 h-9 rounded-full border border-[rgba(92,61,46,0.1)] bg-cream flex items-center justify-center text-text-mid transition-all hover:bg-brown hover:text-white hover:border-brown">
               <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
            </button>
          )}
          <button onClick={handleCopyLink} className="w-9 h-9 rounded-full border border-[rgba(92,61,46,0.1)] bg-cream flex items-center justify-center text-text-mid transition-all hover:bg-brown hover:text-white hover:border-brown" title="Copy Link">
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
