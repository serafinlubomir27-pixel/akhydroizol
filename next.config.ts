import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // podrezavanie.eu → akhydroizol.sk (301 permanent)
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'podrezavanie.eu' }],
        destination: 'https://akhydroizol.sk/:path*',
        permanent: true,
      },
      // www → non-www
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.akhydroizol.sk' }],
        destination: 'https://akhydroizol.sk/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
