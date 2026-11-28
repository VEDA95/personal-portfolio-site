import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';

// Hosts allowed to serve images to astro:assets. Payload serves uploads from /api/media/file/*.
const payloadOrigins = [
  'https://api.stefanscorner.dev',
  'http://localhost:3001',
  process.env.PUBLIC_PAYLOAD_URL
].filter(Boolean);

const remotePatterns = [...new Set(payloadOrigins)].map((origin) => {
  const url = new URL(origin);

  return {
    protocol: url.protocol.replace(':', ''),
    hostname: url.hostname,
    port: url.port || undefined,
    pathname: '/api/media/file/**'
  };
});

// https://astro.build/config
export default defineConfig({
  output: 'server',
  integrations: [react()],
  adapter: node({
    mode: 'standalone'
  }),
  vite: {
    plugins: [tailwindcss()]
  },
  image: {
    remotePatterns
  }
});
