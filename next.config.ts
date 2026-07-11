import type { NextConfig } from "next";

const repoBasePath = "/Official-Assembly-Website-V3";
const isProjectPages = process.env.PROJECT_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isProjectPages ? repoBasePath : "",
  assetPrefix: isProjectPages ? `${repoBasePath}/` : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
