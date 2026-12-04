/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/services/Web3", destination: "/", permanent: true },
      { source: "/services/Ui", destination: "/", permanent: true },
      { source: "/services/Nocode", destination: "/", permanent: true },
      { source: "/othersections/Test", destination: "https://mindalgo.noxalgo.in", permanent: false },
    ];
  },
  images: {
    domains: ["thinkwebhub.com"],
  },
};

export default nextConfig;
