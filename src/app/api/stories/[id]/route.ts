import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/stories/[id]
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const story = await prisma.story.findUnique({
      where: { id },
    });

    if (!story) {
      return NextResponse.json({ error: "Story not found" }, { status: 404 });
    }
    return NextResponse.json(story);
  } catch (error) {
    console.error("[GET /api/stories/[id]] error:", error);
    return NextResponse.json({ error: "Failed to fetch story" }, { status: 500 });
  }
}

// PUT /api/stories/[id]
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const updated = await prisma.story.update({
      where: { id },
      data: {
        title: body.title,
        author: body.author,
        excerpt: body.excerpt,
        content: body.content,
        image: body.image,
        date: body.date,
        category: body.category,
      },
    });

    return NextResponse.json(updated);
  } catch (error: any) {
    console.error("[PUT /api/stories/[id]] error:", error);
    if(error.code === 'P2025') {
       return NextResponse.json({ error: "Story not found" }, { status: 404 });
    }
    return NextResponse.json({ error: "Failed to update story" }, { status: 500 });
  }
}

// DELETE /api/stories/[id]
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.story.delete({
      where: { id }
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("[DELETE /api/stories/[id]] error:", error);
    if(error.code === 'P2025') {
        return NextResponse.json({ error: "Story not found" }, { status: 404 });
    }
    return NextResponse.json({ error: "Failed to delete story" }, { status: 500 });
  }
}
