/* eslint-disable @typescript-eslint/no-var-requires */
const path = require('path')

/** @type {import('next').NextConfig} */
module.exports = {
  trailingSlash: true,
  reactStrictMode: false,
  webpack: config => {
    config.resolve.alias = {
      ...config.resolve.alias,
      apexcharts: path.resolve(__dirname, './node_modules/apexcharts-clevision')
    }
    return config
  },
typescript: {
  ignoreBuildErrors: true,
}
,
  eslint: {
    ignoreDuringBuilds: true
  },
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '192.168.1.55',
        port: '7002',
        pathname: '/uploads/**' // allow all files under /uploads
      },
      {
        protocol: 'https',
        hostname: 'btcashapi.btcashnft.com',
        port: '7002',
        pathname: '/uploads/**'
      },
       {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000',
        pathname: '/uploads/**' // allow all files under /uploads
      },
    ]
  }
}
