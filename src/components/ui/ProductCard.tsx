"use client";

import Link from "next/link";
import { formatPrice } from "@/data/products";
import { useWishlist } from "@/contexts/WishlistContext";

// API returns null for optional fields; undefined is also accepted (for backward compat)
interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  creator: string;
  isBestseller?: boolean;
  storyTag?: string | null;
  badge?: string | null;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const isWished = isInWishlist(product.id);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <div className="bg-cream rounded-[20px] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(92,61,46,0.14)] cursor-pointer group">
      <Link href={`/produk/${product.id}`} className="block relative">
        <div className="relative h-[260px] overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {product.badge && (
            <span className="absolute top-[14px] left-[14px] bg-sage text-white px-[11px] py-1 rounded-full text-[0.65rem] font-semibold tracking-[0.08em] uppercase">
              {product.badge}
            </span>
          )}
        </div>

        {/* Wishlist Button (absolute top-right relative to block) */}
        <button 
          onClick={handleWishlistClick}
          className="absolute top-[14px] right-[14px] w-[34px] h-[34px] bg-[rgba(250,247,242,0.88)] backdrop-blur-[4px] rounded-full flex items-center justify-center hover:bg-white transition-colors"
        >
          <svg
            className={`w-4 h-4 transition-colors ${isWished ? 'text-red-500 fill-red-500' : 'text-brown-light fill-none'}`}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        <div className="pt-[18px] px-5 pb-5 relative">
          <p className="text-[0.7rem] font-medium tracking-[0.12em] uppercase text-sage mb-[6px]">
            {typeof product.category === 'object' ? (product.category as any)?.name : product.category}
          </p>
          <p className="font-serif text-base font-semibold text-text-dark mb-1 leading-[1.3]">
            {product.name}
          </p>
          <p className="text-[0.78rem] text-text-light mb-[14px]">
            oleh {product.creator}
          </p>

          <div className="flex items-center justify-between">
            <span className="font-bold text-[1.05rem] text-brown">
              {formatPrice(product.price)}
            </span>
            {product.storyTag && (
              <span className="text-[0.65rem] font-semibold tracking-[0.08em] text-gold border border-gold px-[9px] py-[3px] rounded-full uppercase">
                {product.storyTag}
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
