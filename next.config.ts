import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import imageRedirects from "./scripts/image-redirect-map.json";

// Never redirect a URL to itself — that causes infinite 308 loops (broke dining images).
const fixFirstImageRedirects = (imageRedirects.renames ?? [])
  .filter(({ from, to }: { from: string; to: string }) => from !== to)
  .map(({ from, to }: { from: string; to: string }) => ({
    source: from,
    destination: to,
    permanent: true as const,
  }));

const nextConfig: NextConfig = {
  // Allow both localhost and 127.0.0.1 for HMR / client hydration in dev.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  // Client router cache: keep visited pages in memory so back/forward & revisit
  // reuse the already-loaded route instead of refetching immediately.
  experimental: {
    staleTimes: {
      dynamic: 60,
      static: 300,
    },
  },
  // Avoid /_next/image CPU work inside the Cloudflare Worker (error 1102).
  // Assets are already WebP under /public; serve them as static files.
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    qualities: [100, 75],
  },
  async redirects() {
    return [
      // Legacy image URLs must 301 to final assets in one hop (before folder rewrites).
      ...fixFirstImageRedirects,
      {
        source: "/properties/de-square",
        destination: "/properties/d-square",
        permanent: true,
      },
      {
        source: "/properties/reunion-de-square/:path*",
        destination: "/properties/reunion-d-square/:path*",
        permanent: true,
      },
      {
        source: "/events/beach-venue",
        destination: "/events#private-beach-venue",
        permanent: true,
      },
      {
        source: "/properties/ocean-cafe",
        destination: "/dining",
        permanent: true,
      },
      {
        source: "/properties/reunion-seren",
        destination: "/properties/reunion-serene",
        permanent: true,
      },
      {
        source: "/properties/experiances/:path*",
        destination: "/properties/experiences/:path*",
        permanent: true,
      },
      {
        source: "/properties/ocean%20cafe/:path*",
        destination: "/properties/ocean-cafe/:path*",
        permanent: true,
      },
      {
        source: "/properties/ocean cafe/:path*",
        destination: "/properties/ocean-cafe/:path*",
        permanent: true,
      },
      {
        source: "/properties/ocean-cafe/cafevd.mp4",
        destination: "/properties/ocean-cafe/oceancafe.mp4",
        permanent: true,
      },
      {
        source: "/properties/ocean%20cafe/cafevd.mp4",
        destination: "/properties/ocean-cafe/oceancafe.mp4",
        permanent: true,
      },
      {
        source: "/properties/ocean cafe/cafevd.mp4",
        destination: "/properties/ocean-cafe/oceancafe.mp4",
        permanent: true,
      },
    ];
  },
  async headers() {
    const imageCache = [
      {
        key: "Cache-Control",
        value: "public, max-age=86400, stale-while-revalidate=604800",
      },
    ];
    const htmlCache = [
      {
        key: "Cache-Control",
        value: "public, max-age=3600, stale-while-revalidate=86400",
      },
    ];
    return [
      {
        source: "/",
        headers: htmlCache,
      },
      {
        source: "/about",
        headers: htmlCache,
      },
      {
        source: "/dining",
        headers: htmlCache,
      },
      {
        source: "/events",
        headers: htmlCache,
      },
      {
        source: "/contact",
        headers: htmlCache,
      },
      {
        source: "/properties",
        headers: htmlCache,
      },
      {
        source: "/properties/:path*",
        headers: imageCache,
      },
      {
        source: "/blogs/:path*",
        headers: imageCache,
      },
      {
        source: "/wellness/:path*",
        headers: imageCache,
      },
      {
        source: "/team/:path*",
        headers: imageCache,
      },
      {
        source: "/logoo.png",
        headers: imageCache,
      },
      {
        source: "/reunion-src-logo.jpeg",
        headers: imageCache,
      },
      {
        source: "/assets/:path*",
        headers: imageCache,
      },
    ];
  },
};

export default nextConfig;

/**
 * Do NOT start Miniflare on ordinary `npm run dev`.
 * With OpenNext R2/DO cache bindings, local workerd hits:
 *   SQLite _cf_ALARM … / MiniflareCoreError ERR_RUNTIME_FAILURE
 * Opt in only when you need CF bindings locally:
 *   OPEN_NEXT_CLOUDFLARE_DEV=1 npm run dev
 * (or `npm run dev:cf`)
 */
if (process.env.OPEN_NEXT_CLOUDFLARE_DEV === "1") {
  initOpenNextCloudflareForDev();
}