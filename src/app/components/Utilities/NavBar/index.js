"use client";

import { useState } from "react";
import InputSearch from "./InputSearch";
import UserActionButton from "./UserActionButton";
import Link from "next/link";

export default function Navbar() {
  const [query, setQuery] = useState("");

  const handleSearch = (keyword) => {
    console.log("🔍 Cari novel:", keyword);
  };

  return (
    <nav className="bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-500 shadow-lg p-4 sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between">
        <div className="text-white font-bold text-xl">📚 Novel Catalog</div>

        <div className="hidden md:flex space-x-6">
          <Link href="/" className="text-white hover:text-yellow-300 transition-colors">Home</Link>
          <Link href="/fantasy" className="text-white hover:text-yellow-300 transition-colors">Fantasy</Link>
          <Link href="/action" className="text-white hover:text-yellow-300 transition-colors">Action</Link>
          <Link href="/strategy" className="text-white hover:text-yellow-300 transition-colors">Strategy</Link>
          <Link href="/rekomendasi" className="text-white hover:text-yellow-300 transition-colors">Rekomendasi</Link>

          <UserActionButton />
        </div>

        <div className="hidden md:flex ml-4 w-56">
          <InputSearch query={query} setQuery={setQuery} onSearch={handleSearch} />
        </div>
      </div>
    </nav>
  );
}
