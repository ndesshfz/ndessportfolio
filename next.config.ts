import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Next blocks dev resources (HMR + the hydration bootstrap) from any origin
  // other than `localhost`. Opening the dev server at 127.0.0.1 or over the
  // LAN would therefore render the page with no client JS at all — no motion,
  // no reveals, no dialogs. Allow the common local hosts explicitly.
  allowedDevOrigins: ['localhost', '127.0.0.1'],
};

export default nextConfig;
