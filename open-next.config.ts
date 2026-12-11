import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";
import doQueue from "@opennextjs/cloudflare/overrides/queue/do-queue";

/**
 * OpenNext on Cloudflare — no R2 required (no card / R2 subscription).
 * Uses Workers static assets for prerendered/ISR cache reads.
 * DO queue kept for revalidation scheduling.
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  queue: doQueue,
  enableCacheInterception: true,
});
