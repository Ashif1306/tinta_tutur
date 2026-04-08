import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requestDuitkuTransaction } from "@/lib/duitku";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { 
      items, 
      total, 
      customer, 
      shippingCost, 
      serviceFee,
      address,
      paymentMethod 
    } = body;

    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;

    if (!items || !total || !customer) {
      return NextResponse.json(
        { error: "Data pesanan tidak lengkap." },
        { status: 400 }
      );
    }

    // 1. Generate Order Number
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const randomStr = Math.random().toString(36).substring(2, 7).toUpperCase();
    const orderNumber = `TT-${dateStr}-${randomStr}`;

    // 2. Create Order in DB
    // 2. Create Order in DB
    const order = await prisma.order.create({
      data: {
        orderNumber: orderNumber,
        userId: userId,
        customerName: `${customer.firstName} ${customer.lastName}`,
        date: new Date().toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        }),
        total: total,
        status: "Menunggu Pembayaran",
        paymentStatus: "Unpaid",
        items: items,
        address: address,
        shippingCost: shippingCost,
        serviceFee: serviceFee,
      },
    });

    // 3. Prepare Duitku Request
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    
    // Map items for Duitku
    const itemDetails = items.map((item: any) => ({
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    }));

    // Add shipping & service fee as items for Duitku
    if (shippingCost > 0) {
      itemDetails.push({ name: "Biaya Pengiriman", price: shippingCost, quantity: 1 });
    }
    if (serviceFee > 0) {
      itemDetails.push({ name: "Biaya Layanan", price: serviceFee, quantity: 1 });
    }

    const duitkuResponse = await requestDuitkuTransaction({
      orderId: order.orderNumber,
      amount: total,
      productDetails: `Pembayaran Pesanan ${order.orderNumber} di Tinta Tutur`,
      email: customer.email,
      customerDetail: {
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
        phoneNumber: customer.phone,
      },
      itemDetails: itemDetails,
      callbackUrl: `${baseUrl}/api/payment/callback`,
      returnUrl: `${baseUrl}/konfirmasi/sukses?orderId=${order.orderNumber}`,
      paymentMethod: paymentMethod,
    });

    return NextResponse.json({
      success: true,
      paymentUrl: duitkuResponse.paymentUrl,
      orderNumber: order.orderNumber,
    });
  } catch (error: any) {
    console.error("[POST /api/payment] Error:", error);
    return NextResponse.json(
      { error: error.message || "Gagal memproses pembayaran." },
      { status: 500 }
    );
  }
}
