/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true, // opsional tapi disarankan
  images: {
    domains: [
      'books.google.com',
      'books.googleusercontent.com',
      'placehold.co',
      'avatars.githubusercontent.com', // ✅ tambahan untuk avatar GitHub
    ],
  },
};

export default nextConfig;

