/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/midas-demo',
        destination: 'https://midas-demo-lilac.vercel.app',
        permanent: false,
      },
      {
        source: '/burnrate',
        destination: 'https://burnrate.today',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;

import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';
initOpenNextCloudflareForDev();
