import type { NextConfig } from "next";
import { hostname } from "os";

const nextConfig: NextConfig = {
  // cacheComponents: true,
  // partialPrefetching: true,
  serverExternalPackages: ["pdfkit"],
  typescript: {
    ignoreBuildErrors: true,
    tsconfigPath: 'tsconfig.json',
  },
  eslint: {
        ignoreDuringBuilds: true,
    },
  /* config options here */

  images: {
    remotePatterns: [
      {
        hostname: 'm0o6rdu7md.ufs.sh',
      }
      // new URL('m0o6rdu7md.ufs.sh')
    ],
    // localPatterns: [
    //   {
    //     pathname: '/public/**',
    //     search: '',
    //   },
    // ],
  },
};

export default nextConfig;
