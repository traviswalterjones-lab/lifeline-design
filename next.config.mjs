/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Short shareable link straight to the homepage video.
  async redirects() {
    return [{ source: "/video", destination: "/#videogwb", permanent: false }];
  },
};

export default nextConfig;
