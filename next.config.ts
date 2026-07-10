import type { NextConfig } from "next";

const repoBasePath = "/Official-Assembly-Website-V3";
const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isGithubPages ? repoBasePath : "",
  assetPrefix: isGithubPages ? `${repoBasePath}/` : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
