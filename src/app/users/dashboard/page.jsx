import { prisma } from "@/libs/prisma";

export default async function DashboardPage() {
  const userId = 1; // dummy

  const collections = await prisma.collection.findMany({
    where: { userId },
    include: { novel: true },
  });

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-gray-200 p-8">
      <h1 className="text-3xl font-bold text-yellow-400 mb-6">
        📚 Koleksi Novel Kamu
      </h1>

      {collections.length === 0 ? (
        <p>Kamu belum menambahkan novel apa pun.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {collections.map((item) => (
            <div
              key={item.id}
              className="bg-[#1a2437] rounded-xl shadow-lg p-4 hover:shadow-xl transition-all"
            >
              <img
                src={item.novel.coverUrl}
                alt={item.novel.title}
                className="w-full h-64 object-cover rounded-md mb-3"
              />
              <h2 className="text-lg font-semibold text-yellow-400">
                {item.novel.title}
              </h2>
              <p className="text-sm text-gray-400">{item.novel.author}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
