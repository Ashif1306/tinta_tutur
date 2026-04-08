import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;

    console.log("[GET /api/orders/me] Session:", !!session, "User ID:", userId);

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized - No Session or User ID found" },
        { status: 401 }
      );
    }

    const orders = await (prisma as any).order.findMany({
      where: { userId: userId },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(orders);
  } catch (error) {
    console.error("[GET /api/orders/me] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}
