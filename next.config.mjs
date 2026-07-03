const githubPagesBasePath =
  process.env.GITHUB_ACTIONS === "true" ? "/SPARK-landing-page" : undefined;

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: githubPagesBasePath,
  assetPrefix: githubPagesBasePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
