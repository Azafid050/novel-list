"use client";
import { useEffect, useState } from "react";
import Novellist from "@/app/components/Novellist";
import Pagination from "@/app/components/utilities/Pagination";


export default function FantasyPage() {
  const [novels, setNovels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    async function fetchNovels() {
      setLoading(true);
      const startIndex = (page - 1) * 10;
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=fantasy%20novel&startIndex=${startIndex}&maxResults=10`
      );
      const data = await res.json();
      setNovels(data.items || []);
      setTotal(data.totalItems || 0);
      setLoading(false);
    }

    fetchNovels();
  }, [page]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f1c] to-[#1b2b40] text-gray-100 p-6">
      <h1 className="text-3xl font-bold text-pink-400 mb-6 drop-shadow-lg">
        ✨ Fantasy Novels
      </h1>

      <Novellist novelList={novels} clickable loading={loading} />


      <Pagination
        totalItems={total}
        itemsPerPage={10}
        onPageChange={setPage}
      />
    </div>
  );
}
