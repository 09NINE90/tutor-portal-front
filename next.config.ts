import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    output: 'standalone',

    telemetry: false,

    experimental: {
        optimizePackageImports: ['@mui/material', '@mui/icons-material'],
    },

    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**.png',
                port: '',
                pathname: '/**',
            },
        ],
    },

    transpilePackages: ['@mui/material', '@mui/icons-material'],
};

export default nextConfig;
