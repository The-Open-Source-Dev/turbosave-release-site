import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const base = process.env.SITE_BASE || '/';
const siteUrl = 'https://the-open-source-dev.github.io/turbosave-release-site/';

export default defineConfig({
  base,
  plugins: [{
    name: 'release-site-hosting',
    // JSX uses root-relative links locally. Prefix those links for project Pages.
    transform(code, id) {
      if (base === '/' || !id.replaceAll('\\', '/').includes('/src/') || !id.endsWith('.jsx')) return;
      return code.replace(/(["'`])\/(?=media\/|data\/|licenses\/|[a-z-]+\.html|#|["'`])/g, `$1${base}`);
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, context) {
        const page = context.path.split('/').pop();
        const canonical = siteUrl + (page === 'index.html' ? '' : page);
        return { html, tags: [{ tag: 'link', attrs: { rel: 'canonical', href: canonical }, injectTo: 'head' }] };
      },
    },
    generateBundle() {
      const pages = ['', 'windows.html', 'android.html', 'supported-sites.html', 'licenses.html', 'privacy.html', 'terms.html'];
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
