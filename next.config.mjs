/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    unoptimized: true,
  },

  // 👇 AGREGA ESTO
  experimental: {
    allowedDevOrigins: [
      "http://10.0.2.2:3000",
      "http://localhost:3000",
      "http://127.0.0.1:3000"
    ]
  }
}

export default nextConfig
