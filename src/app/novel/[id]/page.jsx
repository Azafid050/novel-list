"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function NovelDetailPage() {
  const params = useParams();
  const id = params?.id;

  const [novel, setNovel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNovelDetail() {
      try {
        setLoading(true);
        const res = await fetch(`https://www.googleapis.com/books/v1/volumes/${id}`);
        if (!res.ok) throw new Error("Gagal mengambil data");
        const data = await res.json();
        setNovel(data);
      } catch (error) {
        console.error("Gagal memuat detail novel:", error);
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchNovelDetail();
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex justify-center items-center bg-[#0a0f1c] text-gray-300 text-lg">
        ⏳ Memuat detail novel...
      </div>
    );

  if (!novel)
    return (
      <div className="min-h-screen flex justify-center items-center bg-[#0a0f1c] text-red-400 text-lg">
        Novel tidak ditemukan 😢
      </div>
    );

  const info = novel.volumeInfo || {};
  const thumbnail =
    info.imageLinks?.thumbnail?.replace("http:", "https:") || "/no-image.png";

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f1c] to-[#1b2b40] text-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-[#1a2437] p-6 rounded-2xl shadow-lg">
        {/* Gambar & Detail Novel */}
        <div className="flex flex-col md:flex-row gap-6">
          <img
            src={thumbnail}
            alt={info.title}
            className="w-48 h-72 object-cover rounded-lg shadow-md"
          />
          <div>
            <h1 className="text-3xl font-bold text-yellow-400 mb-2">{info.title}</h1>
            <p className="text-sm text-gray-400 mb-3">
              {info.authors ? info.authors.join(", ") : "Penulis tidak diketahui"}
            </p>
            {info.publishedDate && (
              <p className="text-gray-400 mb-2">📅 {info.publishedDate}</p>
            )}
            {info.pageCount && (
              <p className="text-gray-400 mb-2">📖 {info.pageCount} halaman</p>
            )}
            {info.categories && (
              <p className="text-gray-400 mb-2">🏷️ {info.categories.join(", ")}</p>
            )}
          </div>
        </div>

        {/* Deskripsi */}
        <div className="mt-6 text-gray-300 leading-relaxed">
          {info.description ? (
            <p
              dangerouslySetInnerHTML={{ __html: info.description }}
              className="text-justify"
            />
          ) : (
            <p>Tidak ada deskripsi untuk novel ini.</p>
          )}
        </div>

        {/* Tombol Koleksi dan Google Books */}
        {info.infoLink && (
          <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center">
            <a
              href={info.infoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-lg shadow-md transition-all text-center"
            >
              📚 Baca di Google Books
            </a>

            <button
              onClick={async () => {
                try {
                  const dummyUserId = 1;
                  const res = await fetch("/api/collections", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      userId: dummyUserId,
                      novelId: parseInt(id),
                    }),
                  });

                  const data = await res.json();
                  if (res.ok && data.success) {
                    alert("✅ Novel berhasil ditambahkan ke koleksi!");
                  } else if (data.message === "Novel sudah ada di koleksi") {
                    alert("⚠️ Novel ini sudah ada di koleksi kamu!");
                  } else {
                    alert("❌ Gagal menambahkan ke koleksi.");
                  }
                } catch (error) {
                  console.error(error);
                  alert("❌ Terjadi kesalahan.");
                }
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-all text-center"
            >
              💾 Tambahkan ke Koleksi
            </button>
          </div>
        )}

        {/* 💬 Bagian Komentar */}
        <div className="mt-10 bg-[#162033] p-6 rounded-xl">
          <h2 className="text-xl font-bold text-yellow-400 mb-4">Komentar Pembaca</h2>

          <CommentForm novelId={id} />
          <CommentList novelId={id} />
        </div>
      </div>
    </div>
  );
}

/* ===============================
   💬 Komponen Form Komentar
=============================== */
function CommentForm({ novelId }) {
  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const content = form.comment.value.trim();
    if (!content) return alert("Komentar tidak boleh kosong");

    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: 1, // dummy
          novelId: parseInt(novelId),
          content,
        }),
      });

      const data = await res.json();
      if (data.success) {
        alert("💬 Komentar berhasil dikirim!");
        form.reset();
      } else {
        alert("❌ Gagal menambahkan komentar");
      }
    } catch (err) {
      console.error(err);
      alert("❌ Terjadi kesalahan");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <textarea
        name="comment"
        placeholder="Tulis komentar kamu..."
        className="w-full p-3 rounded-lg bg-[#1b2b40] text-gray-200 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-500"
      ></textarea>
      <button
        type="submit"
        className="mt-3 bg-yellow-500 hover:bg-yellow-600 text-black px-5 py-2 rounded-lg font-semibold"
      >
        Kirim Komentar
      </button>
    </form>
  );
}

/* ===============================
   💬 Komponen List Komentar
=============================== */
function CommentList({ novelId }) {
  const [comments, setComments] = useState([]);

  async function fetchComments() {
    const res = await fetch(`/api/comments?novelId=${novelId}`);
    const data = await res.json();
    if (data.success) setComments(data.data);
  }

  useEffect(() => {
    fetchComments();
  }, [novelId]);

  return (
    <div className="space-y-4">
      {comments.length === 0 ? (
        <p className="text-gray-400">Belum ada komentar. Jadilah yang pertama!</p>
      ) : (
        comments.map((c) => (
          <div key={c.id} className="p-4 bg-[#1b2b40] rounded-lg border border-gray-700">
            <p className="text-gray-200">{c.content}</p>
            <p className="text-sm text-gray-500 mt-2">
              ✍️ {c.user?.name || "User"} ·{" "}
              {new Date(c.createdAt).toLocaleString("id-ID")}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
