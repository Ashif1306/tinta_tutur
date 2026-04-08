import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/products/[id]
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const product = await prisma.product.findUnique({
      where: { id },
      include: { category: true }
    });

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    // Map `image` → `imageUrl`
    return NextResponse.json({ ...product, imageUrl: product.image });
  } catch (error) {
    console.error("[GET /api/products/[id]] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch product" },
      { status: 500 }
    );
  }
}

// PUT /api/products/[id]
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    // We expect the body to possibly contain mapped imageUrl or raw image
    const imageString = body.image || body.imageUrl;

    const updated = await prisma.product.update({
      where: { id },
      data: {
        name: body.name,
        price: body.price ? Number(body.price) : undefined,
        image: imageString,
        description: body.description,
        categoryId: body.categoryId,
        creator: body.creator,
        isBestseller: body.isBestseller,
        storyTag: body.storyTag,
        badge: body.badge,
        makerQuote: body.makerQuote,
        makerImage: body.makerImage,
        technicalSpecs: body.technicalSpecs,
        gallery: body.gallery,
        variants: body.variants,
        variantGroups: body.variantGroups,
        benefits: body.benefits,
        shareText: body.shareText,
        socialPlatforms: body.socialPlatforms,
        weight: body.weight !== undefined ? (body.weight === null ? null : Number(body.weight)) : undefined,
        dimensions: body.dimensions !== undefined ? body.dimensions : undefined,
      },
    });

    return NextResponse.json({ ...updated, imageUrl: updated.image });
  } catch (error: any) {
    console.error("[PUT /api/products/[id]] error:", error);
    if(error.code === 'P2025') {
       return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
}

// DELETE /api/products/[id]
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    await prisma.product.delete({
      where: { id }
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("[DELETE /api/products/[id]] error:", error);
    if(error.code === 'P2025') {
        return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 }
    );
  }
}
