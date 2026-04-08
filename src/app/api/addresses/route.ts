import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function GET() {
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

    const addresses = await prisma.address.findMany({
      where: { userId: user.id },
      orderBy: [
        { isDefault: 'desc' },
        { createdAt: 'desc' }
      ]
    });

    return NextResponse.json(addresses);
  } catch (error) {
    console.error("GET Addr error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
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

    const data = await req.json();

    const isDefaultReq = data.isDefault === true;

    // Check if it's the first address to make it default regardless of input
    const existingCount = await prisma.address.count({
      where: { userId: user.id }
    });

    const isDefault = existingCount === 0 || isDefaultReq;

    if (isDefault && existingCount > 0) {
      await prisma.address.updateMany({
        where: { userId: user.id }, 
        data: { isDefault: false }
      });
    }

    const newAddress = await prisma.address.create({
      data: {
        userId: user.id,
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
        isDefault: isDefault
      }
    });

    return NextResponse.json(newAddress, { status: 201 });
  } catch (error) {
    console.error("POST Addr error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
