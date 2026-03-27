"use client"; 
// 🔹 Menandakan komponen ini dijalankan di sisi client (browser) — karena menggunakan React Hooks seperti useState dan useEffect

import { useEffect, useState } from "react"; 
// 🔹 useState → untuk menyimpan data state (novel, loading, page, genre)
// 🔹 useEffect → untuk menjalankan efek samping (fetch data API)

import { fetchNovels } from "@/libs/api"; 
// 🔹 Import fungsi fetchNovels dari libs/api.js → digunakan untuk ambil data novel dari Google Books API

import Novellist from "@/app/components/Novellist"; 
// 🔹 Komponen untuk menampilkan daftar novel (judul, cover, author)

import Pagination from "@/app/components/utilities/Pagination"; 
// 🔹 Komponen untuk navigasi antar halaman (pagination)

// ====================================================================
// 📘 Halaman: RekomendasiPage
// Fungsi: Menampilkan novel rekomendasi acak berdasarkan genre berbeda
// setiap kali halaman direfresh
// ====================================================================
export default function RekomendasiPage() {
  // ===============================
  // 📦 STATE MANAGEMENT
  // ===============================
  const [novels, setNovels] = useState([]); // daftar novel dari API
  const [loading, setLoading] = useState(true); // status loading data
  const [page, setPage] = useState(1); // halaman aktif (untuk pagination)
  const [genre, setGenre] = useState(""); // genre novel yang dipilih secara acak

  // 🎭 Daftar genre yang akan dipilih secara acak
  const genres = [
    "romance",
    "fantasy",
    "action",
    "mystery",
    "adventure",
    "horror",
    "sci-fi",
    "thriller",
    "drama",
    "comedy",
  ];

  // ====================================================================
  // 🎲 USE EFFECT 1 — Pilih genre secara acak setiap kali halaman direfresh
  // ====================================================================
  useEffect(() => {
    // 🔹 Ambil salah satu genre secara acak dari array di atas
    const randomGenre = genres[Math.floor(Math.random() * genres.length)];
    setGenre(randomGenre); // simpan ke state genre
  }, []); // dijalankan hanya sekali saat pertama kali halaman dimuat

  // ====================================================================
  // 🔁 USE EFFECT 2 — Ambil data novel berdasarkan genre dan halaman
  // ====================================================================
  useEffect(() => {
    if (!genre) return; // jika genre belum diset, hentikan dulu

    const fetchData = async () => {
      setLoading(true); // tampilkan status loading saat ambil data
      const startIndex = (page - 1) * 10; // hitung indeks awal untuk pagination

      // 🔹 Ambil data novel sesuai genre acak & halaman saat ini
      const data = await fetchNovels(genre, startIndex);

      // 🔹 Simpan hasilnya ke state novels
      setNovels(data);

      // 🔹 Matikan indikator loading
      setLoading(false);
    };

    fetchData(); // panggil fungsi di atas
  }, [genre, page]); // dijalankan setiap kali genre atau page berubah

  // ====================================================================
  // 🖼️ RENDER UI — Tampilan halaman rekomendasi novel
  // ====================================================================
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0a0f1c] via-[#111827] to-[#1b2b40] text-gray-100 px-6 py-10">
      {/* 
        🎨 Penjelasan styling:
        - min-h-screen → tinggi penuh layar
        - bg-gradient-to-b → gradasi dari atas ke bawah
        - from-[#0a0f1c] → warna dasar atas (gelap)
        - via-[#111827] → warna tengah (biru tua)
        - to-[#1b2b40] → warna bawah
        - text-gray-100 → teks putih keabu-abuan
        - px-6 py-10 → padding sisi & atas bawah
      */}

      <div className="max-w-7xl mx-auto text-center">
        {/* 
          - max-w-7xl → lebar maksimal container
          - mx-auto → posisi di tengah
          - text-center → teks rata tengah
        */}
        <h1 className="text-4xl font-extrabold text-yellow-400 mb-8 drop-shadow-[0_0_10px_#FFD700]">
          ✨ Rekomendasi Novel "{genre?.toUpperCase()}"
        </h1>
        {/* 
          🏷️ Menampilkan judul halaman dan genre acak yang dipilih
          - text-yellow-400 → warna teks kuning
          - drop-shadow → efek cahaya kuning di teks
        */}

        {/* 🔹 Komponen daftar novel */}
        <Novellist novelList={novels} loading={loading} clickable />
        {/* 
          Props:
          - novelList → data novel yang ditampilkan
          - loading → indikator loading
          - clickable → item novel bisa diklik untuk melihat detail
        */}

        {/* 🔹 Komponen pagination */}
        <div className="mt-8">
          <Pagination currentPage={page} onPageChange={setPage} />
        </div>
      </div>
    </main>
  );
}
