/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Short shareable link straight to the homepage video.
  async redirects() {
    return [{ source: "/video", destination: "/#video", permanent: false }];
  },
};

export default nextConfig;
