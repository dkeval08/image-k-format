/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      // Keep every API call on this site's origin. The browser then never
      // needs to resolve or open a cross-site connection to Render, which is
      // what produced intermittent "Network Error" uploads for visitors on
      // flaky DNS / filtering networks.
      {
        source: "/backend/:path*",
        destination: "https://image-k-format-backend.onrender.com/api/:path*",
      },
    ];
  },
};

export default nextConfig;
