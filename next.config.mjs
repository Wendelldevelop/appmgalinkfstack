/** @type {import("next").NextConfig} */
const nextConfig = {
  // Serve o protótipo direto na raiz, sem carregar React nem iframe.
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/prototipo.html" }] };
  },
  async headers() {
    return [{ source: "/prototipo.html", headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }] }];
  },
};

export default nextConfig;
