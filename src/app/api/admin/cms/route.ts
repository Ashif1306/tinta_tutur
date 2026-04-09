import { prisma } from "@/lib/prisma";
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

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
      where: { key: "home_data" },
    });

    return NextResponse.json(config?.value || {});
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
      where: { key: "home_data" },
      update: { value: body },
      create: { key: "home_data", value: body },
    });

    return NextResponse.json(config.value);
  } catch (error) {
    console.error("CMS POST Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
