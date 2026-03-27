// 🌐 src/libs/api.js
// File ini berfungsi untuk mengambil data novel dari Google Books API.
// Terdapat dua fungsi utama: 
// 1️⃣ fetchNovels → untuk daftar novel berdasarkan genre / keyword
// 2️⃣ fetchNovelById → untuk detail novel berdasarkan ID

// 🔗 Base URL dari Google Books API
const GOOGLE_BOOKS_BASE_URL = "https://www.googleapis.com/books/v1/volumes";

/* =====================================================================
 * 📚 FUNGSI 1 — Ambil Daftar Novel
 * =====================================================================
 * @param {string} query        → Kata kunci pencarian (contoh: "romance" atau "fantasy")
 * @param {number} startIndex   → Indeks awal (untuk pagination)
 * @param {number} maxResults   → Jumlah hasil yang ingin ditampilkan per halaman
 * 
 * 🔎 Contoh penggunaan:
 *   fetchNovels("romance", 0, 10)
 *   → Mengambil 10 novel bertema romance dari index ke-0
 * =====================================================================
 */
export async function fetchNovels(query, startIndex = 0, maxResults = 10) {
  try {
    // 🛰️ Kirim permintaan (request) ke Google Books API dengan parameter pencarian
    const res = await fetch(
      `${GOOGLE_BOOKS_BASE_URL}?q=${encodeURIComponent(query)}&startIndex=${startIndex}&maxResults=${maxResults}`
    );

    // 📦 Ubah hasil respons jadi format JSON
    const data = await res.json();

    // ✅ Kembalikan hasil daftar buku (jika ada)
    return data.items || [];
  } catch (error) {
    // ❌ Jika terjadi error, tampilkan pesan di console dan kembalikan array kosong
    console.error("❌ Gagal mengambil data novel:", error);
    return [];
  }
}

/* =====================================================================
 * 📘 FUNGSI 2 — Ambil Detail Novel berdasarkan ID
 * =====================================================================
 * @param {string} id → ID unik novel dari Google Books (contoh: "zyTCAlFPjgYC")
 * 
 * 📖 Fungsi ini digunakan di halaman detail novel, 
 * agar bisa menampilkan deskripsi, penulis, rating, dan informasi lengkap.
 * =====================================================================
 */
export async function fetchNovelById(id) {
  try {
    // 🛰️ Kirim request ke endpoint detail buku
    const res = await fetch(`${GOOGLE_BOOKS_BASE_URL}/${id}`);

    // 📦 Ubah hasil ke format JSON
    const data = await res.json();

    // ✅ Kembalikan data detail novel
    return data || null;
  } catch (error) {
    // ❌ Jika gagal, tampilkan pesan di console dan kembalikan null
    console.error("❌ Gagal mengambil detail novel:", error);
    return null;
  }
}
