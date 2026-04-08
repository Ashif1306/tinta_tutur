import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const categoriesList = await prisma.category.findMany({
      select: { name: true },
    });

    const uniqueCategories = categoriesList.map((item) => item.name);

    if (uniqueCategories.length === 0) {
      return NextResponse.json(["Kain", "Aksesoris", "Perhiasan", "Lainnya"], { status: 200 });
    }

    return NextResponse.json(uniqueCategories, { status: 200 });
  } catch (error) {
    console.error("Error fetching categories:", error);
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 });
  }
}
