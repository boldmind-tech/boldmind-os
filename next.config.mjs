/** @type {import('next').NextConfig} */
// ─────────────────────────────────────────────────────────────────────────────

// The only differences per app are:
//   - transpilePackages list (add/remove based on app's package.json deps)
//   - async rewrites (only amebogist needs RSS/sitemap)
// ─────────────────────────────────────────────────────────────────────────────
const nextConfig = {
  transpilePackages: [
    '@boldmind-tech/ui',
    '@boldmind-tech/auth',
    '@boldmind-tech/utils',
    '@boldmind-tech/api-client',
    '@boldmind-tech/pwa',

  ],

  output: 'standalone',

  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.boldmind.ng'       },
      { protocol: 'https', hostname: '**.amebogist.ng'      },
      { protocol: 'https', hostname: '**.educenter.com.ng'  },
      { protocol: 'https', hostname: 'res.cloudinary.com'   },
      { protocol: 'https', hostname: '**.vercel.app'        },
      { protocol: 'https', hostname: '**.r2.cloudflarestorage.com' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com'   },
    ],
  },

  eslint: {
    ignoreDuringBuilds: true,
  },

  typescript: {
    ignoreBuildErrors: true,
  },

  experimental: {
    externalDir: true,
  },

  webpack: (config) => {
    config.resolve.symlinks = true;
    return config;
  },
};

export default nextConfig;
