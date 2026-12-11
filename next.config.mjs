/** @type {import('next').NextConfig} */
const githubPages = process.env.GITHUB_PAGES === "true";

const nextConfig = {
  cacheComponents: false,
  ...(githubPages
    ? {
        output: "export",
        basePath: "/MyTube",
        assetPrefix: "/MyTube",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
};

export default nextConfig;
