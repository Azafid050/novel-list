import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma"; // pastikan foldernya "libs", bukan "lib"

// ✅ Handle POST request untuk menambah koleksi
export async function POST(req) {
  try {
    const { userId, novelId } = await req.json();

    console.log("📥 Data diterima:", { userId, novelId });

    // Cek apakah koleksi sudah ada
    const existing = await prisma.collection.findFirst({
      where: { userId, novelId },
    });

    if (existing) {
      return NextResponse.json({ success: false, message: "Novel sudah ada di koleksi" });
    }

    // Tambah data baru ke database
    const newCollection = await prisma.collection.create({
      data: { userId, novelId },
    });

    console.log("✅ Koleksi berhasil dibuat:", newCollection);
    return NextResponse.json({ success: true, data: newCollection });

  } catch (error) {
    console.error("❌ Gagal menambahkan koleksi:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// (optional) kalau kamu mau handle GET untuk test
export async function GET() {
  return NextResponse.json({ message: "API Collections aktif 🚀" });
}
