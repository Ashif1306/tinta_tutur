import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }
    
    // Fetch user details from DB to get latest phone, address, etc.
    // @ts-ignore: Prisma client needs regeneration but is locked by dev server
    const user = await (prisma.user as any).findUnique({
      where: { email: session.user.email },
      select: {
        name: true,
        email: true,
        image: true,
        role: true,
        phone: true,
        birthDate: true,
        address: true,
      }
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error("[GET /api/me]", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const data = await request.json();
    const { name, phone, birthDate, address, image } = data;

    // @ts-ignore: Prisma client needs regeneration but is locked by dev server
    const updatedUser = await (prisma.user as any).update({
      where: { email: session.user.email },
      data: {
        ...(name && { name }),
        phone: phone ?? undefined,
        birthDate: birthDate ?? undefined,
        address: address ?? undefined,
        image: image ?? undefined,
      },
    });

    return NextResponse.json({ success: true, user: updatedUser });
  } catch (error) {
    console.error("[PATCH /api/me]", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
