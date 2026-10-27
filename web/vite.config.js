import { defineConfig } from 'vite';
import { resolve } from 'path';
// `npm run build` = the website. `npm run build:crazygames` / `npm run build:itch` = builds for game sites
// (the mode sets import.meta.env.VITE_PORTAL; see src/portal.js).
export default defineConfig(({ mode }) => {
  const portal = ['crazygames', 'itch'].includes(mode) ? mode : '';
  const sdkTag = { name: 'portal-sdk', transformIndexHtml: html => (portal === 'crazygames' ? html.replace('<head>', '<head>\n    <script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>') : html) };
  return {
    base: './',
    plugins: [sdkTag],
    define: { 'import.meta.env.VITE_PORTAL': JSON.stringify(portal) },
    build: {
      outDir: portal ? `dist-${portal}` : 'dist', chunkSizeWarningLimit: 1500, sourcemap: false,
      rollupOptions: { input: portal ? { main: resolve(__dirname, 'index.html') } : { main: resolve(__dirname, 'index.html'), admin: resolve(__dirname, 'admin.html'), ads: resolve(__dirname, 'ads.html') } },
    },
    server: { host: true },
  };
});
