import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { pagePath, seoHtml, seoPages, siteUrl } from './seo.js';

export default defineConfig({
  plugins: [{
    name: 'release-site-hosting',
    transformIndexHtml: {
      order: 'post',
      handler(html, context) {
        const page = context.path.split('/').pop();
        return seoHtml(html, page);
      },
    },
    generateBundle() {
      const pages = Object.keys(seoPages).map(pagePath);
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + pages.map(page => `<url><loc>${siteUrl}${page}</loc></url>`).join('') + '</urlset>\n' });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${siteUrl}sitemap.xml\n` });
    },
  }],
  build: {
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL('./index.html', import.meta.url)),
        windows: fileURLToPath(new URL('./windows.html', import.meta.url)),
        android: fileURLToPath(new URL('./android.html', import.meta.url)),
        sites: fileURLToPath(new URL('./supported-sites.html', import.meta.url)),
        licenses: fileURLToPath(new URL('./licenses.html', import.meta.url)),
        privacy: fileURLToPath(new URL('./privacy.html', import.meta.url)),
        terms: fileURLToPath(new URL('./terms.html', import.meta.url)),
      },
    },
  },
});
