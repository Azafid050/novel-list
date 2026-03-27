"use client";
import { useState } from "react";

export default function Pagination({ totalItems, itemsPerPage = 10, onPageChange }) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const handleChangePage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    onPageChange(page);
  };

  if (totalPages <= 1) return null; // gak usah tampil kalau cuma 1 halaman

  return (
    <div className="flex justify-center items-center gap-3 mt-8 text-white">
      <button
        onClick={() => handleChangePage(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-1 bg-indigo-600 rounded-lg disabled:opacity-50 hover:bg-indigo-700 transition"
      >
        Prev
      </button>

      <span className="text-gray-300">
        Halaman <b>{currentPage}</b> dari <b>{totalPages}</b>
      </span>

      <button
        onClick={() => handleChangePage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-1 bg-indigo-600 rounded-lg disabled:opacity-50 hover:bg-indigo-700 transition"
      >
        Next
      </button>
    </div>
  );
}
