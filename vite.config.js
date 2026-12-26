import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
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
