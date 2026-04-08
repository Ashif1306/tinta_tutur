import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/products — return all products
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get("category");
    const sort = searchParams.get("sort");

    const where: any = {};
    if (categoryId) {
      where.categoryId = categoryId;
    }

    let orderBy: any = { createdAt: "desc" };
    if (sort === "terbaru") {
      orderBy = { createdAt: "desc" };
    } else if (sort === "terpopuler") {
      orderBy = [ { isBestseller: "desc" }, { createdAt: "desc" } ];
    } else if (sort === "harga-rendah") {
      orderBy = { price: "asc" };
    } else if (sort === "harga-tinggi") {
      orderBy = { price: "desc" };
    }

    const products = await prisma.product.findMany({
      where,
      orderBy,
      include: { category: true },
    });

    // Map `image` → `imageUrl` for ProductCard compatibility
    const mapped = products.map((p) => ({ ...p, imageUrl: p.image }));


    return NextResponse.json(mapped);
  } catch (error) {
    console.error("[GET /api/products] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

// POST /api/products — create a new product (admin use)
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, price, image, description, categoryId, creator, isBestseller, storyTag, badge, makerQuote, makerImage, technicalSpecs, gallery, variants, variantGroups, benefits, shareText, socialPlatforms, weight, dimensions } = body;

    // Basic validation
    if (!name || !price || !image || !description || !categoryId || !creator) {
      return NextResponse.json(
        { error: "Missing required fields: name, price, image, description, category, creator" },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({
      data: {
        name,
        price: Number(price),
        image,
        description,
        categoryId, // Use ID from Category model
        creator,
        isBestseller: isBestseller ?? false,
        storyTag: storyTag ?? null,
        badge: badge ?? null,
        makerQuote: makerQuote ?? null,
        makerImage: makerImage ?? null,
        technicalSpecs: technicalSpecs ?? null,
        gallery: gallery ?? [],
        variants: variants ?? [],
        variantGroups: variantGroups ?? [],
        benefits: benefits ?? [],
        shareText: shareText ?? null,
        socialPlatforms: socialPlatforms ?? ["facebook", "twitter", "whatsapp"],
        weight: (weight !== undefined && weight !== null) ? Number(weight) : null,
        dimensions: dimensions ?? null,
      },
    });

    return NextResponse.json({ ...product, imageUrl: product.image }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/products] error:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
