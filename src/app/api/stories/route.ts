import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/stories
export async function GET() {
  try {
    const stories = await prisma.story.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(stories);
  } catch (error) {
    console.error("[GET /api/stories] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch stories" },
      { status: 500 }
    );
  }
}

// POST /api/stories
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, author, excerpt, content, image, date, category } = body;

    if (!title || !author || !excerpt || !content || !image || !date || !category) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const newStory = await prisma.story.create({
      data: {
        title,
        author,
        excerpt,
        content,
        image,
        date,
        category,
      },
    });

    return NextResponse.json(newStory, { status: 201 });
  } catch (error) {
    console.error("[POST /api/stories] error:", error);
    return NextResponse.json(
      { error: "Failed to create story" },
      { status: 500 }
    );
  }
}
