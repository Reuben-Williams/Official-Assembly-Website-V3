import { describe, expect, it, vi } from "vitest";

import { assetPath } from "@/lib/assets";
import { siteRoutes } from "@/lib/site";

describe("site routing", () => {
  it("publishes the existing Stitch screens as static-friendly routes", () => {
    expect(siteRoutes.map((route) => route.href)).toEqual([
      "/",
      "/about",
      "/news",
      "/resources",
      "/voting",
      "/community-spotlight",
      "/social",
      "/newsletter",
      "/contact",
    ]);
  });
});

describe("project page asset paths", () => {
  it("prefixes root-relative assets when a base path is configured", () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "/Official-Assembly-Website-V3");

    expect(assetPath("/images/morales/photo.jpg")).toBe(
      "/Official-Assembly-Website-V3/images/morales/photo.jpg",
    );

    vi.unstubAllEnvs();
  });

  it("does not double-prefix already-prefixed assets", () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "/Official-Assembly-Website-V3");

    expect(assetPath("/Official-Assembly-Website-V3/images/photo.jpg")).toBe(
      "/Official-Assembly-Website-V3/images/photo.jpg",
    );

    vi.unstubAllEnvs();
  });
});
