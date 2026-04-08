import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { orderNumber } = body;

    if (!orderNumber) {
      return NextResponse.json({ error: "Order number is required" }, { status: 400 });
    }

    // Update order status to Paid
    const updatedOrder = await (prisma as any).order.update({
      where: { orderNumber: orderNumber },
      data: {
        status: "Perlu Dikirim",
        paymentStatus: "Paid",
      },
    });

    return NextResponse.json({ 
      success: true, 
      message: `Order ${orderNumber} marks as Paid (Simulated)`,
      order: updatedOrder
    });
  } catch (error: any) {
    console.error("[Debug Pay Order] Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
