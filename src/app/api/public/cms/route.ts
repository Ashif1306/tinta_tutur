import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const config = await prisma.cmsConfig.findUnique({
      where: { key: "home_data" },
    });

    if (!config) {
      // Default data if none exists
      return NextResponse.json({
        hero: [
          {
            image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=85&auto=format&fit=crop",
            title: "Setiap Karya\nPunya Cerita",
            subtitle: "Setiap produk membawa kisah, proses, dan makna dari pembuatnya",
            ctaText: "Jelajahi Produk",
            ctaLink: "/produk"
          }
        ],
        about: {
          row1: {
            image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80&auto=format&fit=crop",
            title: "Keaslian yang Terjaga",
            content: "Setiap produk di Tinta Tutur melewati proses kurasi ketat. Kami memastikan bahwa setiap karya dibuat dengan tangan, menggunakan bahan lokal, dan membawa cerita autentik dari pengrajinnya langsung — bukan sekadar label \"handmade\"."
          },
          row2: {
            image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80&auto=format&fit=crop",
            title: "Pemberdayaan Kolektif",
            content: "Lebih dari sekadar platform jual beli, Tinta Tutur adalah ekosistem yang mempertemukan pembeli dengan pengrajin secara bermakna. Setiap transaksi berkontribusi langsung pada kesejahteraan komunitas lokal dan pelestarian budaya."
          }
        },
        featuredStoryId: null
      });
    }

    return NextResponse.json(config.value);
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
