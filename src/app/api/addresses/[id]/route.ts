import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function DELETE(req: Request, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Verify ownership
    const address = await prisma.address.findUnique({
      where: { id: params.id }
    });

    if (!address || address.userId !== user.id) {
      return NextResponse.json({ error: "Not found or Forbidden" }, { status: 403 });
    }

    await prisma.address.delete({
      where: { id: params.id }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE Addr error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PUT(req: Request, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Verify ownership
    const address = await prisma.address.findUnique({
      where: { id: params.id }
    });

    if (!address || address.userId !== user.id) {
      return NextResponse.json({ error: "Not found or Forbidden" }, { status: 403 });
    }

    const data = await req.json();

    const isDefaultReq = data.isDefault === true;

    if (isDefaultReq) {
      await prisma.address.updateMany({
        where: { userId: user.id, id: { not: params.id } },
        data: { isDefault: false }
      });
    }

    const updatedAddress = await prisma.address.update({
      where: { id: params.id },
      data: {
        recipientName: data.recipientName,
        phone: data.phone,
        address: data.address,
        provinsi: data.provinsi,
        provinsiId: data.provinsiId || null,
        kota: data.kota,
        kotaId: data.kotaId || null,
        kecamatan: data.kecamatan,
        kecamatanId: data.kecamatanId || null,
        kelurahan: data.kelurahan,
        kelurahanId: data.kelurahanId || null,
        kodePos: data.kodePos,
        isDefault: isDefaultReq !== undefined ? isDefaultReq : undefined
      }
    });

    return NextResponse.json(updatedAddress, { status: 200 });
  } catch (error) {
    console.error("PUT Addr error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
