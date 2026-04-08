import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { dummyProducts } from "@/data/products";

// Initial Dummy Categories
const categories = [
  {
    name: "Fashion",
    imageUrl: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80&auto=format&fit=crop",
  },
  {
    name: "Kerajinan",
    imageUrl: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80&auto=format&fit=crop",
  },
  {
    name: "Seni",
    imageUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&q=80&auto=format&fit=crop",
  },
  {
    name: "Aksesori",
    imageUrl: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&q=80&auto=format&fit=crop",
  },
];

export async function GET() {
  try {
    // 1. Clear existing Data
    await prisma.cartItem.deleteMany();
    await prisma.product.deleteMany();
    await prisma.category.deleteMany();

    // 2. Insert Categories
    for (const cat of categories) {
      await prisma.category.create({
        data: { name: cat.name, imageUrl: cat.imageUrl }
      });
    }

    // 3. Get freshly created Categories mapping
    const dbCategories = await prisma.category.findMany();
    const catMap = Object.fromEntries(
      dbCategories.map(c => [c.name, c.id])
    );

    // 4. Insert Dummy Products, associating them with the Category IDs
    let insertedCount = 0;
    for (const p of dummyProducts) {
      if (catMap[p.category]) {
        await prisma.product.create({
          data: {
            name: p.name,
            price: p.price,
            image: p.imageUrl,
            description: "Deskripsi Produk " + p.name,
            categoryId: catMap[p.category],
            creator: p.creator,
            isBestseller: !!p.isBestseller,
            storyTag: p.storyTag || null,
            badge: p.badge || null,
          }
        });
        insertedCount++;
      }
    }

    return NextResponse.json({ 
      success: true, 
      message: `Berhasil menanam data. ${dbCategories.length} Kategori & ${insertedCount} Produk masuk ke Database.` 
    });
  } catch (error) {
    console.error("SEED Error:", error);
    return NextResponse.json({ error: "Gagal menyuntik data", details: String(error) }, { status: 500 });
  }
}
