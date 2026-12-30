import { windows, android, repository } from './src/releases.js';

export const siteUrl = new URL('/', process.env.SITE_URL || 'https://turbosave-app.pages.dev').href;
export const pagePath = filename => filename === 'index.html' ? '' : filename.replace(/\.html$/, '');
export const seoPages = {
  'index.html': {
    title: 'TurboSave — Free Video Downloader for Windows & Android',
    description: 'Download TurboSave, a free, open-source video and audio downloader for Windows and Android. Choose an installer, portable EXE, Open APK, or Restricted APK.',
    heading: 'TurboSave for Windows and Android',
    sections: [
      ['Save videos and audio for offline use', 'TurboSave saves supported videos and audio to your device. Choose your format, pick a folder, and play your saved files offline.'],
      ['Choose your download', 'The Windows installer guides you through setup. The portable EXE runs without an installer. Android Open includes YouTube support. Android Restricted excludes YouTube and known adult sites. APK files install the app on Android.'],
    ],
  },
  'windows.html': {
    title: 'TurboSave for Windows — Free Installer & Portable EXE',
    description: 'Get TurboSave for Windows 10 or 11. Download the free installer or portable EXE, queue links, choose formats, and save supported videos and audio offline.',
    heading: 'TurboSave for Windows',
    sections: [['Download the installer or portable EXE', 'Choose the installer for guided setup, or the portable EXE to run without an installer. Requires Windows 10 or 11, x64.'], ['Save to your computer', 'Queue multiple links, select videos from public YouTube playlists, choose a format, and pick a folder. The builds are unsigned. First launch requires internet access to fetch missing tools.']],
  },
  'android.html': {
    title: 'TurboSave for Android — Download Open & Restricted APK',
    description: 'Download TurboSave for Android 7 or later. Compare Open and Restricted APKs, share links to the app, choose formats, and keep saved files on your phone.',
    heading: 'TurboSave for Android',
    sections: [['Choose Open or Restricted', 'Open includes compatible YouTube links. Restricted excludes YouTube and identified adult sources. When updating, choose the same edition already installed.'], ['Save on your phone', 'Share a link to TurboSave, choose a format, and save the file to your device. Requires Android 7 or later. Both editions are stable v1.5.8.']],
  },
  'supported-sites.html': {
    title: 'TurboSave Supported Sites — Search the yt-dlp Catalog',
    description: 'Browse TurboSave’s yt-dlp site catalog with publisher icons and links. Search site names and domains, and check support details before downloading media.',
    heading: 'Supported sites',
    sections: [['Explore the yt-dlp catalog', 'Search site names and publisher domains in the full catalog. Multiple extractors can belong to the same service.'], ['Check your link', 'Availability depends on the link, region, app edition, and installed engine. Listings do not guarantee every link works. Use media you own or have permission to download.']],
  },
  'licenses.html': {
    title: 'TurboSave Licenses & Third-Party Software Notices',
    description: 'Read the TurboSave GPL-3.0-only license, Windows and Android third-party notices, and credits for yt-dlp, Python, Chaquopy, FFmpeg, and site photography.',
    heading: 'Licenses and notices',
    sections: [['Open-source software', 'TurboSave’s original Windows and Android code is licensed under GPL-3.0-only. Read the included notices for third-party components and photography.']],
  },
  'privacy.html': {
    title: 'TurboSave Website Privacy — Storage & External Links',
    description: 'Learn how the TurboSave download website handles your privacy, stores your theme choice, and links to GitHub for release downloads and support requests.',
    heading: 'Website privacy',
    sections: [['What this website stores', 'The website saves your light or dark theme choice in your browser. It uses no analytics, advertising trackers, cookies, or signup forms.'], ['Downloads and external links', 'GitHub hosts the releases and handles downloads under its own privacy statement. GitHub receives requests when you open its links.']],
  },
  'terms.html': {
    title: 'TurboSave Terms of Use — Downloads & Software License',
    description: 'Read the terms for the TurboSave download website, learn about its GPL software license, and find guidance on using the Windows and Android downloads.',
    heading: 'Terms of use',
    sections: [['Software and downloads', 'This site links to TurboSave installers and APKs published on GitHub. TurboSave is available under the GNU General Public License v3.0.'], ['Using TurboSave', 'Save media you own or have permission to download. Follow applicable law and the terms of the services you use.']],
  },
};

const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

export function seoHtml(html, filename) {
  const key = filename || 'index.html';
  const page = seoPages[key];
  if (!page) return html;
  const canonical = siteUrl + pagePath(key);
  const image = `${siteUrl}media/windows.webp`;
  const meta = (name, content, property = false) => `<meta ${property ? 'property' : 'name'}="${name}" content="${escape(content)}">`;
  html = html.replace(/<title>.*?<\/title>/s, `<title>${escape(page.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, meta('description', page.description));
  if (!html.includes('name="description"')) html = html.replace('</head>', `${meta('description', page.description)}\n</head>`);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${siteUrl}#website`, name: 'TurboSave', url: siteUrl },
      { '@type': 'WebPage', '@id': canonical, url: canonical, name: page.title, description: page.description, isPartOf: { '@id': `${siteUrl}#website` } },
      ...(key === 'index.html' ? [{ '@type': 'SoftwareApplication', name: 'TurboSave', url: siteUrl, operatingSystem: 'Windows 10, Windows 11, Android 7+', applicationCategory: 'MultimediaApplication', description: seoPages['index.html'].description, isAccessibleForFree: true, license: 'https://www.gnu.org/licenses/gpl-3.0.html', codeRepository: repository, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }] : []),
    ],
  };
  html = html.replace('</head>', [
    meta('keywords', {
      'index.html': 'TurboSave, video downloader, audio downloader, free downloader, open source, Windows, Android',
      'windows.html': 'TurboSave Windows, Windows video downloader, audio downloader, installer, portable EXE',
      'android.html': 'TurboSave Android, Android video downloader, Open APK, Restricted APK, audio downloader',
      'supported-sites.html': 'TurboSave supported sites, yt-dlp catalog, supported video sites',
      'licenses.html': 'TurboSave license, GPL-3.0, open source, third-party notices',
      'privacy.html': 'TurboSave privacy, website privacy, local storage',
      'terms.html': 'TurboSave terms of use, software license, download terms',
    }[key]),
    `<link rel="canonical" href="${canonical}">`,
    meta('og:site_name', 'TurboSave', true), meta('og:type', 'website', true),
    meta('og:title', page.title, true), meta('og:description', page.description, true),
    meta('og:url', canonical, true), meta('og:image', image, true),
    meta('og:image:alt', 'TurboSave Windows download workspace', true),
    meta('twitter:card', 'summary_large_image'), meta('twitter:title', page.title),
    meta('twitter:description', page.description), meta('twitter:image', image),
    `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`,
    '</head>',
  ].join('\n'));
  // Readable initial content is replaced by the interactive React app on mount.
  const nav = Object.entries(seoPages).map(([file, data]) => `<a href="/${file === 'index.html' ? '' : file}">${escape(data.heading)}</a>`).join(' · ');
  const downloads = ['index.html', 'windows.html', 'android.html'].includes(key)
    ? `<section><h2>Get TurboSave</h2><p><a href="${windows.installer}">Windows installer</a> · <a href="${windows.portable}">Portable EXE</a> · <a href="${android.apk}">Android Open APK</a> · <a href="${android.restricted}">Android Restricted APK</a></p></section>` : '';
  const content = `<header class="shell"><nav aria-label="Main navigation">${nav}</nav></header><main id="main" class="shell directory"><h1>${escape(page.heading)}</h1><p>${escape(page.description)}</p>${page.sections.map(([title, text]) => `<section><h2>${escape(title)}</h2><p>${escape(text)}</p></section>`).join('')}${downloads}</main>`;
  return html.replace('<div id="root"></div>', `<div id="root">${content}</div>`);
}
