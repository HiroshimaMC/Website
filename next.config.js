/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    appDir: true,
    swcPlugins: [["typewind/swc", {}]]
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mc-heads.net"
      }
    ]
  }
};

module.exports = nextConfig;