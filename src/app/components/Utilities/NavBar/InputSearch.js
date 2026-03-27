"use client";
// 🔹 Komponen client — wajib di Next.js App Router kalau pakai hooks seperti useState, useRef, atau useRouter

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { MagnifyingGlass } from "@phosphor-icons/react";

const InputSearch = ({ query, setQuery, onSearch }) => {
  const searchRef = useRef(null);
  const router = useRouter();

  // 🔹 State untuk mengatur status loading (buat efek saat user klik tombol)
  const [isLoading, setIsLoading] = useState(false);

  // 🔹 Fungsi utama untuk handle pencarian
  const handleSearch = async () => {
    const currentValue = searchRef.current?.value.trim() || query.trim();
    if (!currentValue) return;

    // Jalankan callback jika ada
    if (onSearch) onSearch(currentValue);

    // Aktifkan loading sebelum pindah halaman
    setIsLoading(true);

    // 🔹 Langsung arahkan ke halaman /search?q=...
    router.push(`/search?q=${encodeURIComponent(currentValue)}`);

    // 🔹 Setelah pindah halaman, matikan loading (fallback untuk UX)
    setTimeout(() => setIsLoading(false), 1200);
  };

  // 🔹 Fungsi submit (jika user tekan Enter)
  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch();
  };

  // 🔹 Fokus input (opsional, untuk UX)
  const focusSearch = () => {
    if (searchRef.current) searchRef.current.focus();
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full">
      {/* 🔹 Input teks pencarian */}
      <input
        ref={searchRef}
        type="text"
        placeholder="Cari novel..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="px-3 py-1 rounded-l-lg border-none outline-none text-gray-800 w-full"
      />

      {/* 🔹 Tombol cari */}
      <button
        type="submit"
        disabled={isLoading} // 🔹 Matikan tombol kalau sedang loading
        onClick={() => {
          focusSearch();
          handleSearch();
        }}
        className={`px-3 py-1 rounded-r-lg font-semibold flex items-center justify-center transition-colors ${
          isLoading
            ? "bg-yellow-300 cursor-not-allowed"
            : "bg-yellow-400 hover:bg-yellow-500"
        }`}
      >
        {/* 🔹 Ganti ikon jadi teks "..." saat loading */}
        {isLoading ? (
          <span className="animate-pulse">...</span>
        ) : (
          <MagnifyingGlass size={20} weight="bold" />
        )}
      </button>
    </form>
  );
};

export default InputSearch;
