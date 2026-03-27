"use client"; 
// 🔹 Client component karena kita ingin bisa pakai event, animasi, dan interaksi

import Link from "next/link";
import { MagnifyingGlass } from "@phosphor-icons/react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4">
      {/* 🔹 Icon kaca pembesar besar sebagai simbol pencarian */}
      <MagnifyingGlass size={80} weight="duotone" className="text-indigo-500 mb-4" />

      {/* 🔹 Teks utama */}
      <h1 className="text-2xl font-bold text-gray-800 mb-2">
        Hasil pencarian tidak ditemukan 😢
      </h1>

      {/* 🔹 Teks tambahan */}
      <p className="text-gray-500 mb-6 max-w-md">
        Kami tidak menemukan novel yang cocok dengan kata kunci kamu.  
        Coba gunakan kata kunci lain atau periksa ejaan pencarianmu.
      </p>

      {/* 🔹 Tombol untuk kembali ke halaman utama */}
      <Link
        href="/"
        className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
      >
        🔙 Kembali ke Beranda
      </Link>
    </div>
  );
}
