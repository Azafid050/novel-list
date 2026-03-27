"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Novellist from "@/app/components/Novellist"; // pastikan path-nya sesuai

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = (searchParams.get("q") || "").trim();

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!query) {
      setBooks([]);
      setErrorMsg("");
      return;
    }

    const controller = new AbortController();
    const signal = controller.signal;

    const fetchBooks = async () => {
      setLoading(true);
      setErrorMsg("");
      setBooks([]);

      try {
        const res = await fetch(
          `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=20`,
          { signal }
        );
        const data = await res.json();
        const items = data.items || [];

        if (items.length === 0) {
          setErrorMsg("Tidak ditemukan hasil untuk pencarian ini.");
        } else {
          setBooks(items);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Gagal memuat data:", err);
          setErrorMsg("Terjadi kesalahan saat memuat data. Coba lagi nanti.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
    return () => controller.abort();
  }, [query]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f1c] to-[#1b2b40] text-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-yellow-400 drop-shadow-lg">
        🔍 Hasil Pencarian:{" "}
        <span className="text-pink-400">&quot;{query || "(kosong)"}&quot;</span>
      </h1>

      {/* 🌀 Loading Skeleton */}
      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-6 animate-pulse">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="rounded-3xl bg-gradient-to-b from-[#1e1b2e] to-[#2b2340] overflow-hidden"
            >
              <div className="h-52 bg-[#2d3b4f]" />
              <div className="p-3 space-y-2">
                <div className="h-4 bg-[#3b4a63] rounded w-3/4"></div>
                <div className="h-3 bg-[#3b4a63] rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 🚫 Error Message */}
      {!loading && errorMsg && (
        <div className="text-center text-gray-300 mt-8">
          <p className="text-red-400 font-semibold mb-2">{errorMsg}</p>
          <p className="text-sm text-gray-400">
            Coba kata kunci lain atau periksa koneksi internetmu.
          </p>
        </div>
      )}

      {/* ✅ Hasil Pencarian */}
      {!loading && !errorMsg && books.length > 0 && (
        <>
          {/* ✨ Gunakan tampilan yang sama seperti halaman utama */}
          <Novellist novelList={books} clickable />
        </>
      )}
    </div>
  );
}
