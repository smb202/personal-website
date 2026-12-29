/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The blog is hidden until there is a post to show.
  async redirects() {
    return [{ source: "/blog", destination: "/projects", permanent: false }];
  },
};
export default nextConfig;
