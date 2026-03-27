"use client"; // 🔹 Wajib karena ini client component, supaya bisa pakai event handler (misal onclick) jika perlu

import Link from "next/link"; // 🔹 Link dari Next.js untuk navigasi halaman tanpa reload

// 🔹 Komponen Header untuk tiap genre
// genre: string, contoh "Fantasy", "Action", "Strategy"
const Header = ({ genre }) => {

  return (
    <div className="flex justify-between items-center mb-4 mt-6">
      
      {/* 🔹 Judul Genre dengan emoji sesuai genre */}
      <h2 className="text-2xl font-bold text-purple-700">
        {genre === "Fantasy" && "✨ Fantasy"}  {/* 🔹 Emoji dan teks untuk Fantasy */}
        {genre === "Action" && "⚔️ Action"}  {/* 🔹 Emoji dan teks untuk Action */}
        {genre === "Strategy" && "🛡️ Strategy"}{/* 🔹 Emoji dan teks untuk Strategy */}
      </h2>

      {/* 🔹 Link untuk melihat semua novel pada genre ini */}
      {/* href di-generate berdasarkan genre, contoh: /fantasy */}
      <Link 
        href={`/${genre.toLowerCase()}`} 
        className="text-sm text-pink-500 font-semibold hover:underline"
      >
        Lihat Semua
      </Link>
    </div>
  );
};

// 🔹 Export komponen Header supaya bisa digunakan di halaman lain
export default Header;
