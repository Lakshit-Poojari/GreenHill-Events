import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  
  images: {
    qualities: [70, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "qvqbdvsetvxrvkzdfmka.supabase.co",
      },
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
};

export default nextConfig;
