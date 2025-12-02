import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: [
    "192.168.1.107:3000", // IP lokal Anda
    // Tambahkan IP lain jika perlu, misalnya:
    "192.168.1.108:3000",
  ],
};

export default nextConfig;
