import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const config = await prisma.cmsConfig.findUnique({
      where: { key: "site_settings" },
    });

    // Fallback values if nothing in DB yet
    const settings = (config?.value as any) || {
      siteName: "Tinta Tutur",
      slogan: "Karya Nusantara yang Bercerita",
      logo: "",
      description: "Platform e-commerce wadah pencerita karya dan budaya nusantara...",
      email: "halo@tintatutur.com",
      phone: "+62 811-2233-4455"
    };

    return NextResponse.json(settings);
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
