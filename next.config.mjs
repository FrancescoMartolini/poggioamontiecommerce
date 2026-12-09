import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';

/** @type {import("next").NextConfig} */
const nextConfig = { reactStrictMode: true };
export default nextConfig;

// Gives `next dev` the Cloudflare bindings (the local D1 database in .wrangler/state).
initOpenNextCloudflareForDev();
