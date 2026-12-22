import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // issue #94 — lets src/app/global-not-found.tsx (its own <html>) serve
  // unmatched paths now that there is no top-level root layout.
  experimental: { globalNotFound: true },
};

export default nextConfig;
