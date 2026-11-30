import type { NextConfig } from "next";

const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH;
const basePath =
  configuredBasePath === ""
    ? undefined
    : configuredBasePath || "/us/watca";
const publicBasePath = configuredBasePath === "" ? "" : basePath || "";

const PUBLIC_URL = "https://www.policyengine.org/us/watca";
// Proxied requests and preview deployments use a different forwarded host.
const directVisit = [
  {
    type: "header" as const,
    key: "x-forwarded-host",
    value: "working-americans-tax-cut-act-one\\.vercel\\.app",
  },
];

const nextConfig: NextConfig = {
  ...(basePath ? { basePath } : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: publicBasePath,
  },
  poweredByHeader: false,
  async redirects() {
    return [
      // The host root sits outside the configured base path.
      {
        source: "/",
        basePath: false,
        has: directVisit,
        destination: PUBLIC_URL,
        permanent: true,
      },
      // The bare base path goes straight to the URL without a trailing slash.
      {
        source: "/",
        has: directVisit,
        destination: PUBLIC_URL,
        permanent: true,
      },
      {
        source: "/:path*",
        has: directVisit,
        destination: `${PUBLIC_URL}/:path*`,
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
