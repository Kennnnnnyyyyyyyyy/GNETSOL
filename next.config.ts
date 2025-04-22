/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    allowedDevOrigins: [
      'http://localhost:3000',
      'http://127.0.0.1:3000',
      'http://172.20.10.4:3000',     // Current IP
      'http://192.168.0.100:3000',   // Example home Wi-Fi
      'http://10.0.0.2:3000',        // Hotel/enterprise
    ],
  },
};

module.exports = nextConfig;
