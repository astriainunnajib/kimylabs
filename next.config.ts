import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const parseURL = (raw?: string) => {
  if (!raw) return undefined
  try {
    return new URL(raw)
  } catch {
    return undefined
  }
}

const makePublicPreviewURL = parseURL(process.env.FIGMA_PUBLIC_URL)
const previewURLs = [
  makePublicPreviewURL,
  parseURL(process.env.APP_URL),
  parseURL(process.env.SHARED_APP_URL),
].filter((u): u is URL => Boolean(u))

const allowedDevHostnames = Array.from(
  new Set([
    ...previewURLs.map((u) => u.hostname),
    '**.run.app',
    '*.run.app',
    '**.googleusercontent.com',
    '**.figma.site',
  ]),
)
const allowedActionHosts = Array.from(
  new Set([
    ...previewURLs.map((u) => u.host),
    '**.run.app',
    '*.run.app',
    '**.googleusercontent.com',
    '**.figma.site',
  ]),
)

const nextConfig: NextConfig = {
  webpack: (webpackConfig, { dev }) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    if (!dev) {
      webpackConfig.cache = false
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
  output: process.env.FIGMA || process.env.FIGMA_EID ? 'standalone' : undefined,
  outputFileTracingExcludes: {
    '**/*': [
      'node_modules/@swc/core-*',
      'node_modules/@next/swc-*',
      'node_modules/@esbuild/**',
      'node_modules/esbuild/**',
      'node_modules/oxfmt/**',
      'node_modules/@oxfmt/**',
      'node_modules/typescript/**',
      'node_modules/@types/**',
      'node_modules/monaco-editor/**',
      'node_modules/@mediapipe/**',
      'node_modules/hls.js/**',
      'node_modules/stats-gl/**',
      'node_modules/prettier/**',
      'node_modules/happy-dom/**',
      'node_modules/three/**',
      'node_modules/three-stdlib/**',
      'node_modules/@react-three/**',
      'node_modules/troika-*/**',
      'node_modules/meshoptimizer/**',
      'node_modules/lucide-react/**',
      'node_modules/tailwindcss/**',
      'node_modules/@tailwindcss/**',
      'node_modules/lightningcss/**',
      'node_modules/lightningcss-*/**',
      'node_modules/postcss/**',
      'node_modules/sharp/**',
      'node_modules/@img/**',
      '.playwright-cli/**',
      'public/**',
    ],
  },
  images: {
    loader: 'custom',
    loaderFile: './figma-image-loader.ts',
  },
  // Don't block publishing or preview deploys on errors if the emitted JS is valid
  typescript: {
    ignoreBuildErrors: true,
  },
  // `next dev` serves the Make / AI Studio preview at a per-sandbox cross-origin host.
  // Next blocks dev resources (`/_next/*`, HMR WebSocket, internal endpoints) unless
  // the preview origin is listed here, preventing client hydration inside the iframe.
  // Dev-only - ignored by `next build`.
  allowedDevOrigins: allowedDevHostnames,
  productionBrowserSourceMaps: false,
  // Prerender source maps add ~100 MB per static build worker
  enablePrerenderSourceMaps: false,
  experimental: {
    // Keep peak production build memory low while letting `next dev` boot and compile `/` rapidly
    ...(process.env.NODE_ENV === 'production'
      ? {
          cpus: 1,
          workerThreads: false,
          serverMinification: false,
          serverSourceMaps: false,
          webpackMemoryOptimizations: true,
          webpackBuildWorker: true,
          staticGenerationMaxConcurrency: 1,
          staticGenerationMinPagesPerWorker: 100,
          preloadEntriesOnStart: false,
          turbopackMemoryEviction: 'full' as const,
          turbopackGc: {
            minProgressMs: 50,
            rootTtlMs: 0,
          },
          turbopackMinify: {
            client: true,
            server: false,
            edge: false,
          },
          turbopackFileSystemCacheForBuild: false,
        }
      : {
          preloadEntriesOnStart: false,
          turbopackFileSystemCacheForDev: false,
        }),
    optimizePackageImports: ['lucide-react', '@react-three/drei'],
    turbopackSourceMaps: false,
    turbopackInputSourceMaps: false,
    // Payload Admin uses Next Server Actions. Allow exact platform-provisioned preview hosts.
    serverActions: {
      allowedOrigins: allowedActionHosts,
    },
  },
  env: {
    NEXT_PUBLIC_SITE_URL: previewURLs[0]?.origin || 'http://localhost:3000',
    // NOTE: Do not add FIGMA_OAUTH_CLIENT_SECRET, FIGMA_CONTENT_API_ACCESS_KEY,
    // or any other credential here. Values placed in `env` are inlined into
    // the JavaScript bundle by Next.js at build time and become readable by
    // anyone who can load the app's client assets. Server-side code
    // (payload.config.ts, route handlers, server components) can still read
    // these values from `process.env.*` without declaring them here. Only
    // public, non-secret values that explicitly need to be available in
    // browser code should be added - and those should use the `NEXT_PUBLIC_*`
    // naming convention.
    FIGMA_CONTENT_API_CONTENT_SYSTEM_ID: process.env.FIGMA_CONTENT_API_CONTENT_SYSTEM_ID,
    FIGMA_CONTENT_API_URL: process.env.FIGMA_CONTENT_API_URL,
    FIGMA_OAUTH_CLIENT_ID: process.env.FIGMA_OAUTH_CLIENT_ID,
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
