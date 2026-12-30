# TurboSave Release Site

The [TurboSave download site](https://turbosave-app.pages.dev/) links to the Windows and Android releases in the main TurboSave repository.

## Local development

```bash
npm install
npm run dev
```

The site runs at `http://127.0.0.1:4178/`.

## Build

```bash
npm run build
```

The Supported Sites page includes the yt-dlp catalog snapshot in `public/data/yt-dlp/` and publisher favicon assets in its `logos` directory.

## Deploy

Build the site, then upload the contents of `dist/` as a production deployment to the `turbosave-app` project in Cloudflare Pages. When using a ZIP file, put `index.html` and the asset directories at the root of the archive.
