import { afterEach, describe, expect, it, vi } from "vitest";

const publicUrl = "https://www.policyengine.org/us/watca";
const directVisit = [
  {
    type: "header",
    key: "x-forwarded-host",
    value: "working-americans-tax-cut-act-one\\.vercel\\.app",
  },
];

describe("direct Vercel host redirects", () => {
  afterEach(() => vi.unstubAllEnvs());

  it.each([
    { name: "the default base path", basePath: undefined, expected: "/us/watca" },
    { name: "an empty base path", basePath: "", expected: undefined },
  ])("defines the three permanent redirects with $name", async ({ basePath, expected }) => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", basePath);
    vi.resetModules();
    const { default: nextConfig } = await import("../next.config");

    expect(nextConfig.basePath).toBe(expected);
    expect(await nextConfig.redirects?.()).toStrictEqual([
      {
        source: "/",
        basePath: false,
        has: directVisit,
        destination: publicUrl,
        permanent: true,
      },
      {
        source: "/",
        has: directVisit,
        destination: publicUrl,
        permanent: true,
      },
      {
        source: "/:path*",
        has: directVisit,
        destination: `${publicUrl}/:path*`,
        permanent: true,
      },
    ]);
  });
});
