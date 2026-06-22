import path from "path";
import type { NextConfig } from "next";

// Pin Turbopack root to this package so Next does not walk up to e.g.
// C:\Users\<you>\package-lock.json and mis-infer the workspace root.
const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
