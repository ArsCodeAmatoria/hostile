import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:locale(en|fr)/portfolio",
        destination: "/:locale/scripts/hostile-occupancy",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
