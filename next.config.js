const nextConfig = {
  reactStrictMode: true,
  // Hide Next.js dev-mode indicator (bottom-left "N" badge)
  devIndicators: {
    buildActivity: false,
    appIsrStatus: false,
  },
  experimental: {
    swcPlugins: [], cpus: 2,
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? {
      exclude: ['error', 'warn'], // Keep error and warn, remove log, info, debug, etc.
    } : false,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '**', // allows all https domains
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**', // allows all https domains
        pathname: '/**',
      },
    ],
  },
  typescript: { ignoreBuildErrors: true }, eslint: {
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
