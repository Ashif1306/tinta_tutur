import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  try {
    const categories = await (prisma as any).category.findMany({
      include: {
        products: true,
        _count: {
          select: { products: true }
        }
      },
      orderBy: { createdAt: 'asc' }
    });
    
    return NextResponse.json(categories);
  } catch (error) {
    console.error("GET Categories Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  // --- Bypass Auth untuk kemudahan pengujian ---
  // const session = await getServerSession(authOptions);
  // if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  // const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  // if (user?.role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  try {
    const body = await req.json();
    const { name, imageUrl, description } = body;

    const newCategory = await (prisma as any).category.create({
      data: { name, imageUrl, description }
    });

    return NextResponse.json(newCategory);
  } catch (error) {
    console.error("POST Category Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  // --- Bypass Auth untuk kemudahan pengujian ---
  try {
    const body = await req.json();
    const { id, name, imageUrl, description } = body;

    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    const updatedCategory = await (prisma as any).category.update({
      where: { id },
      data: { name, imageUrl, description }
    });

    return NextResponse.json(updatedCategory);
  } catch (error) {
    console.error("PUT Category Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  // --- Bypass Auth untuk kemudahan pengujian ---
  // const session = await getServerSession(authOptions);
  // if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  // const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  // if (user?.role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    await (prisma as any).category.delete({
      where: { id }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE Category Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
