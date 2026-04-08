import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createCallbackSignature } from "@/lib/duitku";

export async function POST(req: NextRequest) {
  try {
    // Duitku sends data as x-www-form-urlencoded
    const formData = await req.formData();
    const merchantCode = formData.get("merchantCode")?.toString();
    const amount = formData.get("amount")?.toString();
    const merchantOrderId = formData.get("merchantOrderId")?.toString();
    const signature = formData.get("signature")?.toString();
    const resultCode = formData.get("resultCode")?.toString();
    const reference = formData.get("reference")?.toString();

    console.log(`[Duitku Callback] Received for Order: ${merchantOrderId}, Result: ${resultCode}`);

    if (!merchantOrderId || !amount || !signature) {
      return NextResponse.json({ error: "Invalid callback data" }, { status: 400 });
    }

    // 1. Verify Signature
    // md5(merchantCode + amount + merchantOrderId + apiKey)
    const localSignature = createCallbackSignature(Number(amount), merchantOrderId);

    if (signature !== localSignature) {
      console.error("[Duitku Callback] Signature mismatch!");
      return NextResponse.json({ error: "Signature mismatch" }, { status: 401 });
    }

    // 2. Update Order Status
    if (resultCode === "00") {
      // Success
      await prisma.order.update({
        where: { orderNumber: merchantOrderId },
        data: {
          status: "Perlu Dikirim",
          paymentStatus: "Paid",
        },
      });
      console.log(`[Duitku Callback] Order ${merchantOrderId} marked as Paid.`);
    } else {
      // Failed or other status
      await prisma.order.update({
        where: { orderNumber: merchantOrderId },
        data: {
          status: "Gagal Pembayaran",
          paymentStatus: "Failed",
        },
      });
      console.log(`[Duitku Callback] Order ${merchantOrderId} marked as Failed.`);
    }

    // Duitku expects "OK" response
    return new Response("OK", { status: 200 });
  } catch (error) {
    console.error("[Duitku Callback] Error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
