/** @type {import('next').NextConfig} */
export default {
  output: "export",
  reactStrictMode: true,
  images: { unoptimized: true },
  turbopack: { root: import.meta.dirname },
};
