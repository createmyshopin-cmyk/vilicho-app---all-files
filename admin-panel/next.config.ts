import {config as loadDotenv} from 'dotenv';
import path from 'path';
import {fileURLToPath} from 'url';

import type {NextConfig} from 'next';

const adminDir = path.dirname(fileURLToPath(import.meta.url));

// Monorepo: also read repo-root `.env.local` for keys (e.g. Razorpay) when they are not in admin-panel/.
// Does not override variables already set by Next from admin-panel/.env*.
loadDotenv({path: path.join(adminDir, '..', '.env.local'), override: false});

const nextConfig: NextConfig = {
  // Use this app folder as tracing root so Next does not pick the parent lockfile as the project root.
  outputFileTracingRoot: adminDir,
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
    ],
  },
  output: 'standalone',
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
