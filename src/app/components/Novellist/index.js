"use client"; // ✅ Wajib untuk komponen yang menggunakan hook (seperti useState, useEffect)
import Image from "next/image"; // ✅ Import komponen Image dari Next.js (untuk optimasi gambar)
import Link from "next/link"; // ✅ Import Link agar navigasi ke halaman detail novel tanpa reload halaman

// 🧩 Komponen utama daftar novel
export default function Novellist({ novelList, clickable = false, loading = false }) {
  // =============================
  // ⚡ 1️⃣ STATE LOADING (SHIMMER)
  // =============================
  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-6 animate-pulse">
        {/* 🔄 Membuat placeholder shimmer sebanyak 10 item */}
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="rounded-3xl overflow-hidden shadow-lg bg-gradient-to-b from-[#2a2445] to-[#1b1930]"
          >
            {/* 🖼 Placeholder cover (gambar loading) */}
            <div className="h-48 w-full bg-gradient-to-r from-[#3b3b5e] via-[#4a4a6f] to-[#3b3b5e] bg-[length:200%_100%] animate-[shimmer_1.5s_infinite]" />

            {/* 📝 Placeholder teks (judul dan penulis) */}
            <div className="p-3 space-y-2">
              <div className="h-4 bg-gradient-to-r from-[#3b3b5e] via-[#4a4a6f] to-[#3b3b5e] rounded-md w-3/4 bg-[length:200%_100%] animate-[shimmer_1.5s_infinite]" />
              <div className="h-3 bg-gradient-to-r from-[#3b3b5e] via-[#4a4a6f] to-[#3b3b5e] rounded-md w-1/2 bg-[length:200%_100%] animate-[shimmer_1.5s_infinite]" />
            </div>
          </div>
        ))}

        {/* 💫 Keyframes shimmer animation */}
        <style jsx>{`
          @keyframes shimmer {
            0% {
              background-position: -200% 0;
            }
            100% {
              background-position: 200% 0;
            }
          }
        `}</style>
      </div>
    );
  }

  // =============================
  // ⚠️ 2️⃣ DATA KOSONG
  // =============================
  if (!novelList || novelList.length === 0) {
    return (
      <p className="text-center text-gray-400 mt-4">
        Tidak ada novel ditemukan.
      </p>
    );
  }

  // =============================
  // 📚 3️⃣ TAMPILAN DAFTAR NOVEL
  // =============================
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-6">
      {/* 🔁 Looping semua data novel */}
      {novelList.map((book) => {
        const info = book.volumeInfo || {}; // 📖 Mengambil data info buku
        const thumbnail =
          // 🖼 Gambar sampul (fallback jika tidak ada)
          info.imageLinks?.thumbnail?.replace("http:", "https:") ||
          "https://placehold.co/400x600?text=No+Cover";
        const id = book.id; // 🔑 ID untuk navigasi detail

        return (
          <Link
            key={id}
            href={`/novel/${id}`} // 🔗 Arahkan ke halaman detail berdasarkan ID
            className="relative rounded-3xl overflow-hidden transform transition-all duration-300 hover:scale-[1.05] hover:shadow-[0_0_25px_rgba(236,72,153,0.5)]"
            style={{
              background:
                "linear-gradient(180deg, #8B5CF6 0%, #6366F1 60%, #EC4899 100%)",
            }}
          >
            {/* ======================
                🖼 Bagian gambar sampul
               ====================== */}
            <div className="relative w-full aspect-[2/3] bg-transparent">
              <Image
                src={thumbnail} // URL gambar sampul
                alt={info.title} // Alt text untuk SEO
                fill // Agar memenuhi container
                className="object-contain p-2 transition-opacity duration-300 hover:opacity-95"
              />
            </div>

            {/* ======================
                📝 Detail teks novel
               ====================== */}
            <div className="p-3 bg-white/10 backdrop-blur-sm transition-all duration-300 group-hover:bg-white/20">
              <h3 className="text-center text-sm font-bold text-white drop-shadow-md line-clamp-2">
                {info.title}
              </h3>
              <p className="text-center text-xs text-white/90 mt-1 italic line-clamp-1">
                {/* Jika tidak ada penulis, tampilkan “Tanpa penulis” */}
                {info.authors ? info.authors.join(", ") : "Tanpa penulis"}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
