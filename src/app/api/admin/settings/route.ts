import { prisma } from "@/lib/prisma";
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

async function isAdmin(req: NextRequest): Promise<boolean> {
  // Method 1: Try NextAuth JWT token
  try {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if (token && token.role === "admin") return true;
  } catch {}

  // Method 2: Try with explicit cookie name
  try {
    const token = await getToken({ 
      req, 
      secret: process.env.NEXTAUTH_SECRET,
      cookieName: "next-auth.session-token"
    });
    if (token && token.role === "admin") return true;
  } catch {}

  // Method 3: Check X-Admin-Email header (sent from admin dashboard that uses localStorage auth)
  const adminEmail = req.headers.get("x-admin-email");
  if (adminEmail) {
    try {
      const user = await prisma.user.findUnique({ where: { email: adminEmail } });
      if (user && user.role === "admin") return true;
    } catch {}
  }

  return false;
}

export async function GET(req: NextRequest) {
  try {
    const config = await prisma.cmsConfig.findUnique({
      where: { key: "site_settings" },
    });

    return NextResponse.json(config?.value || {
      siteName: "Tinta Tutur",
      slogan: "Karya Nusantara yang Bercerita",
      logo: "",
      description: "Platform e-commerce wadah pencerita karya dan budaya nusantara...",
      email: "halo@tintatutur.com",
      phone: "+62 811-2233-4455"
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await isAdmin(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();

    const config = await prisma.cmsConfig.upsert({
      where: { key: "site_settings" },
      update: { value: body },
      create: { key: "site_settings", value: body },
    });

    return NextResponse.json(config.value);
  } catch (error) {
    console.error("Settings POST Error:", error);
    return NextResponse.json({ error: "Internal Server Error", details: (error as any).message }, { status: 500 });
  }
}
