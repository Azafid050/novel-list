import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

// POST → tambah komentar
export async function POST(req) {
  try {
    const { userId, novelId, content } = await req.json();

    if (!content?.trim()) {
      return NextResponse.json({ success: false, message: "Komentar tidak boleh kosong" }, { status: 400 });
    }

    const newComment = await prisma.comment.create({
      data: { userId, novelId, content },
    });

    return NextResponse.json({ success: true, data: newComment });
  } catch (error) {
    console.error("❌ Gagal menambahkan komentar:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// GET → ambil semua komentar berdasarkan novelId
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const novelId = parseInt(searchParams.get("novelId"));

  if (!novelId) {
    return NextResponse.json({ success: false, message: "Novel ID tidak ditemukan" }, { status: 400 });
  }

  const comments = await prisma.comment.findMany({
    where: { novelId },
    include: { user: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ success: true, data: comments });
}
