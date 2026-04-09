import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    const cartItems = await prisma.cartItem.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'asc' }
    });

    // Map it back to the CartItemType frontend expects
    const mapped = cartItems.map(item => ({
      id: item.itemKey, // Frontend uses this unique variant string as its local ID
      productId: item.productId,
      name: item.name,
      price: item.price,
      image: item.image,
      creator: item.creator,
      category: item.category,
      quantity: item.quantity,
      selectedVariants: (item.selectedVariants as Record<string, string>) || {},
      isSelected: item.isSelected
    }));

    return NextResponse.json(mapped);
  } catch (error) {
    console.error("GET Cart Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    const data = await req.json();

    // Check if it's an array for auto-merging multiple anonymous items
    if (Array.isArray(data)) {
      for (const item of data) {
        const existing = await prisma.cartItem.findUnique({
           where: { userId_itemKey: { userId: user.id, itemKey: item.id } } 
        });
        
        if (existing) {
          // Add quantity of anon item to existing logged-in item
          await prisma.cartItem.update({
            where: { id: existing.id },
            data: { quantity: existing.quantity + item.quantity }
          });
        } else {
          await prisma.cartItem.create({
            data: {
              itemKey: item.id,
              userId: user.id,
              productId: item.productId,
              name: item.name,
              price: Number(item.price),
              image: item.image,
              creator: item.creator,
              category: item.category || null,
              quantity: item.quantity || 1,
              selectedVariants: item.selectedVariants || {},
              isSelected: item.isSelected !== false
            }
          });
        }
      }
      return NextResponse.json({ success: true, mergedCount: data.length });
    }

    // Single item add
    const existing = await prisma.cartItem.findUnique({
      where: { userId_itemKey: { userId: user.id, itemKey: data.id } }
    });

    if (existing) {
      const updated = await prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + (data.quantity || 1) }
      });
      return NextResponse.json(updated);
    }

    const newItem = await prisma.cartItem.create({
      data: {
        itemKey: data.id,
        userId: user.id,
        productId: data.productId,
        name: data.name,
        price: Number(data.price),
        image: data.image,
        creator: data.creator,
        category: data.category || null,
        quantity: data.quantity || 1,
        selectedVariants: data.selectedVariants || {},
        isSelected: data.isSelected !== false
      }
    });

    return NextResponse.json(newItem);
  } catch (error) {
    console.error("POST Cart Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    const data = await req.json();

    if (data.action === "toggleAll") {
      // Toggle all items selection
      await prisma.cartItem.updateMany({
        where: { userId: user.id },
        data: { isSelected: data.isSelected }
      });
      return NextResponse.json({ success: true });
    }

    // Specific item update
    const existing = await prisma.cartItem.findUnique({
      where: { userId_itemKey: { userId: user.id, itemKey: data.id } }
    });

    if (!existing) return NextResponse.json({ error: "Item not found" }, { status: 404 });

    const updateData: any = {};
    if (data.quantity !== undefined) updateData.quantity = data.quantity;
    if (data.isSelected !== undefined) updateData.isSelected = data.isSelected;

    const updated = await prisma.cartItem.update({
      where: { id: existing.id },
      data: updateData
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("PUT Cart Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id"); // this is the itemKey 
    const clearAll = searchParams.get("clearAll") === "true";
    const clearSelected = searchParams.get("clearSelected") === "true";

    if (clearAll) {
      await prisma.cartItem.deleteMany({
        where: { userId: user.id }
      });
      return NextResponse.json({ success: true });
    }

    if (clearSelected) {
      await prisma.cartItem.deleteMany({
        where: { userId: user.id, isSelected: true }
      });
      return NextResponse.json({ success: true });
    }

    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    await prisma.cartItem.delete({
      where: { userId_itemKey: { userId: user.id, itemKey: id } }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE Cart Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
