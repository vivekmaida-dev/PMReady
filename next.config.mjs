/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: '/PMReady',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
