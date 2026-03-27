"use client";

import { useEffect, useState } from "react";
import Header from "@/app/components/Novellist/Header";
import Novellist from "@/app/components/Novellist";
import Pagination from "@/app/components/utilities/Pagination";

export default function HomePage() {
  const [fantasyNovels, setFantasyNovels] = useState([]);
  const [actionNovels, setActionNovels] = useState([]);
  const [strategyNovels, setStrategyNovels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    async function fetchAllNovels() {
      setLoading(true);

      const startIndex = (page - 1) * 10;

      // 🔹 Ambil 3 genre sekaligus
      const urls = [
        `https://www.googleapis.com/books/v1/volumes?q=fantasy%20novel&startIndex=${startIndex}&maxResults=10`,
        `https://www.googleapis.com/books/v1/volumes?q=action%20novel&startIndex=${startIndex}&maxResults=10`,
        `https://www.googleapis.com/books/v1/volumes?q=military%20strategy%20novel%20OR%20war%20strategy%20novel&startIndex=${startIndex}&maxResults=10`,
      ];

      try {
        const responses = await Promise.all(urls.map((url) => fetch(url)));
        const data = await Promise.all(responses.map((res) => res.json()));

        setFantasyNovels(data[0].items || []);
        setActionNovels(data[1].items || []);
        setStrategyNovels(data[2].items || []);

        // Total gabungan (estimasi kasar)
        const totalCount =
          (data[0].totalItems || 0) +
          (data[1].totalItems || 0) +
          (data[2].totalItems || 0);

        setTotal(totalCount);
      } catch (err) {
        console.error("❌ Gagal ambil data:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchAllNovels();
  }, [page]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f1c] to-[#1b2b40] text-gray-100 p-6">
      <h1 className="text-3xl font-bold text-yellow-400 mb-6 drop-shadow-lg text-center">
        📚 Novel Global
      </h1>

      {/* ✨ Fantasy Section */}
      <Header genre="Fantasy" />
      <Novellist novelList={fantasyNovels} clickable loading={loading} />

      {/* 🔥 Action Section */}
      <Header genre="Action" />
      <Novellist novelList={actionNovels} clickable loading={loading} />

      {/* 🧠 Strategy Section */}
      <Header genre="Strategy" />
      <Novellist novelList={strategyNovels} clickable loading={loading} />

      {/* 📄 Pagination */}
      <div className="mt-10">
        <Pagination
          totalItems={total}
          itemsPerPage={10}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}
