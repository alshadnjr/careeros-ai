/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/ai-coach",
        destination: "/coach",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
