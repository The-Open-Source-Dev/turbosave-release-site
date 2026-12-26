import React, { useLayoutEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, ChevronDown, FileText, FolderOpen, Layers, Link2, Monitor, Moon, Play, Scissors, Search, Smartphone, Sun, Video, Music2 } from 'lucide-react';
import { MarkGithubIcon } from '@primer/octicons-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { android, releases, repository, windows } from './releases.js';
import { useSmoothScroll } from './animation.js';
import { AppPreview, Launch, Reveal, ScrollWalkthrough, WelcomeNote } from './showcase.jsx';
import { platformDetails, siteExamples } from './product.js';
import './styles.css';
import SiteCatalog from './site-catalog.jsx';

const cn = (...classes) => twMerge(clsx(classes));
const page = document.body.dataset.page;
const themeKey = 'turbosave-theme';

try {
  const saved = localStorage.getItem(themeKey);
  if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
} catch {
  // The browser may block storage. The switch still works for this page.
}

function ThemeSwitch() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme);

  function toggleTheme() {
    const isDark = theme ? theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    const next = isDark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem(themeKey, next);
    } catch {
      // Keep the selected theme for the current page.
    }
  }

  return (
    <button type="button" className="icon-link theme-switch" aria-label="Switch light or dark theme" onClick={toggleTheme}>
      <Moon className="moon" size={19} aria-hidden="true" />
      <Sun className="sun" size={20} aria-hidden="true" />
    </button>
  );
}

function External({ children, ...props }) {
  return <a {...props} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function Header() {
  return (
    <header className="header shell">
      <a className="brand" href="/" aria-label="TurboSave home">
        <img src="/media/turbosave.svg" alt="" width="32" height="32" />
        <span>TurboSave</span>
      </a>
      <nav className="nav-rail" aria-label="Main navigation">
        <a href="/windows.html" aria-current={page === 'windows' ? 'page' : undefined}><Monitor size={16} aria-hidden="true" />Windows</a>
        <a href="/android.html" aria-current={page === 'android' ? 'page' : undefined}><Smartphone size={16} aria-hidden="true" />Android</a>
        <a href="/supported-sites.html" aria-current={page === 'sites' ? 'page' : undefined}><Layers size={16} aria-hidden="true" />Supported sites</a>
      </nav>
      <div className="utilities">
        <ThemeSwitch />
        <External className="icon-link github" href={repository} aria-label="TurboSave on GitHub (opens in a new tab)">
          <MarkGithubIcon size={22} aria-hidden="true" />
        </External>
        <a href="/#download" className="nav-download" aria-label="Download TurboSave"><ArrowDownToLine size={17} aria-hidden="true" /><span>Download</span></a>
      </div>
    </header>
  );
}

function Action({ children, href, primary = false, Icon = ArrowDownToLine }) {
  return (
    <a className={cn('action', primary && 'action-primary')} href={href}>
      <span>{children}</span>
      <span className="action-icon"><Icon size={17} aria-hidden="true" /></span>
    </a>
  );
}

function Hero() {
  const androidFirst = useAndroidFirst();
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <Launch><p className="availability"><span aria-hidden="true" /> Free and open source</p></Launch>
        <Launch delay={0.06}><h1 id="hero-title">Save it<br /><em>for offline.</em></h1></Launch>
        <Launch delay={0.13}><p className="hero-description">TurboSave saves videos and audio to your device. Choose your format, pick a folder, and play your files offline.</p></Launch>
        <Launch className="hero-actions" delay={0.19}>
          <Action href={androidFirst ? android.apk : windows.installer} primary> {androidFirst ? 'Download Android APK' : 'Download for Windows'}</Action>
          <p className="install-tip hero-install-tip">{androidFirst ? androidTip : windowsTip}</p>
          <a href="#download" className="text-link">All download options <ArrowDown size={15} aria-hidden="true" /></a>
          <a href="#walkthrough" className="text-link">See how it works <ArrowDown size={15} aria-hidden="true" /></a>
        </Launch>
      </div>
      <AppPreview />
    </section>
  );
}

const androidTip = 'Android may ask to allow installs from your browser — tap Settings → Allow';
const windowsTip = 'Unsigned open-source build — if SmartScreen appears, click More info → Run anyway';
function useAndroidFirst() {
  const [mobile, setMobile] = useState(() => matchMedia('(max-width: 767px)').matches);
  useLayoutEffect(() => {
    const media = matchMedia('(max-width: 767px)');
    const update = () => setMobile(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return /Android/i.test(navigator.userAgent) || (mobile && !/Windows/i.test(navigator.userAgent));
}
function DownloadRow({ Icon, name, details, version, url, label, notes, alternate, alternateLabel }) {
  return (
    <article className="download-row">
      <div className="platform">
        <span className="platform-icon"><Icon size={25} aria-hidden="true" /></span>
        <div><h3>{name}</h3><p>{details}</p></div>
      </div>
      <div className="release-info">
        <span className="version">{version}</span>
        <External href={notes} className="text-link">Release notes <ArrowUpRight size={14} aria-hidden="true" /></External>
      </div>
      <div className="download-actions">
        <Action href={url} primary>{label}</Action>
        <p className="install-tip">{name === 'Android' ? androidTip : windowsTip}</p>
        <a className="secondary-download" href={alternate}>{alternateLabel} <ArrowDownToLine size={14} aria-hidden="true" /></a>
        {name === 'Android' && <p className="edition-tip">Open includes YouTube; Restricted excludes YouTube and known adult sites.</p>}
      </div>
    </article>
  );
}

function Downloads() {
  const androidFirst = useAndroidFirst();
  const windowsRow = <DownloadRow Icon={Monitor} name="Windows" details="Windows 10 or 11 · x64" version={`v${windows.version}`} url={windows.installer} label="Download installer" notes={windows.notes} alternate={windows.portable} alternateLabel="Portable .exe" />;
  const androidRow = <DownloadRow Icon={Smartphone} name="Android" details="Android 7+ · ARM and ARM64" version={`v${android.version} · Stable`} url={android.apk} label="Download Open APK" notes={android.notes} alternate={android.restricted} alternateLabel={`Restricted APK ${android.version}`} />;
  return (
    <section className="downloads shell" id="download" aria-labelledby="download-title">
      <Reveal className="section-heading">
        <h2 id="download-title">Downloads</h2>
        <External href={releases} className="text-link">All GitHub releases <ArrowUpRight size={15} aria-hidden="true" /></External>
      </Reveal>
      <Reveal className="download-list">
        {androidFirst ? <>{androidRow}{windowsRow}</> : <>{windowsRow}{androidRow}</>}
      </Reveal>
      <Reveal className="download-guide">
        <div className="download-guide-heading">
          <h3>Which file should I choose?</h3>
          <p>Pick the one that fits your device.</p>
        </div>
        <dl className="download-guide-options">
          <div>
            <dt><Monitor size={18} aria-hidden="true" />Windows installer <span>Easy choice for PC</span></dt>
            <dd>For your Windows computer. Open the file and follow the steps to install TurboSave.</dd>
          </div>
          <div>
            <dt><FolderOpen size={18} aria-hidden="true" />Portable .exe</dt>
            <dd>For your Windows computer too. Open the file to run TurboSave without going through an installer.</dd>
          </div>
          <div>
            <dt><Smartphone size={18} aria-hidden="true" />Open APK</dt>
            <dd>For your Android phone. An APK is a file that installs an app. This version includes YouTube support.</dd>
          </div>
          <div>
            <dt><Smartphone size={18} aria-hidden="true" />Restricted APK</dt>
            <dd>For your Android phone too. This version blocks YouTube and known adult sites. Other supported sites still work.</dd>
          </div>
        </dl>
        <p className="download-guide-update">Already have TurboSave on Android? Choose the same version type you installed before: Open or Restricted.</p>
      </Reveal>
    </section>
  );
}

const questions = [
  ['Which Windows file should I get?', <>Use the installer for a regular setup. Choose the portable app if you want to run TurboSave without installing it. The Windows builds are unsigned, and the first launch needs an internet connection to fetch any missing tools.</>],
  ['How do I install the Android APK?', <>Open the APK on your phone and follow Android’s prompts. Android may ask you to allow installation from the app that opened the file. If you’re updating TurboSave, choose the same edition you already have.</>],
  ['Where can I report a problem?', <>Open an issue and include your platform, TurboSave version, and steps to reproduce the problem. Remove any private links or file paths from your report. <External href={`${repository}/issues`}>GitHub issues <ArrowUpRight size={13} aria-hidden="true" /></External></>],
];

function Faq() {
  return (
    <section className="faq shell" id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">Installation FAQ</h2>
      <Reveal>
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}

function SiteStrip() {
  return (
    <section className="site-strip shell" aria-labelledby="site-strip-title">
      <Reveal>
        <div className="site-strip-heading">
          <h2 id="site-strip-title">Supported sites</h2>
          <a href="/supported-sites.html" className="text-link">Browse the guide <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
        <ul>
          {siteExamples.filter(({ name }) => ['YouTube', 'Instagram', 'TikTok', 'Facebook', 'Vimeo', 'SoundCloud'].includes(name)).map(({ name }) =>
            <li key={name}><a href={`/supported-sites.html?q=${encodeURIComponent(name)}`}><SiteMark name={name} /><span>{name}</span></a></li>
          )}
        </ul>
      </Reveal>
    </section>
  );
}

function FeatureShowcase() {
  return (
    <section className="feature-showcase" id="features" aria-labelledby="features-title">
      <div className="shell">
        <Reveal className="feature-intro">
          <h2 id="features-title">Explore the apps.</h2>
          <p>Preview the available formats before you save. Once the download finishes, the file is in the folder you chose.</p>
        </Reveal>
        <div className="feature-panels">
          <Reveal className="feature-panel feature-windows">
            <div className="feature-panel-copy">
              <Monitor size={25} aria-hidden="true" />
              <h3>Queue it on Windows.</h3>
              <p>Batch multiple links, select videos from a public YouTube playlist, or trim a supported clip.</p>
              <a className="text-link" href="/windows.html">Explore Windows <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
            <div className="panel-art panel-art-desktop"><img src="/media/windows.webp" width="1440" height="760" alt="Windows download workspace with batch and playlist tools" loading="lazy" /></div>
          </Reveal>
          <Reveal className="feature-panel feature-android" delay={0.12}>
            <div className="feature-panel-copy">
              <Smartphone size={25} aria-hidden="true" />
              <h3>Share it on Android.</h3>
              <p>Open TurboSave from the share menu and keep the saved file in your local library.</p>
              <a className="text-link" href="/android.html">Explore Android <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
            <div className="panel-art panel-art-phone"><img src="/media/android.webp" width="412" height="915" alt="Android home screen with link input and Library tab" loading="lazy" /></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PlatformPage({ platform }) {
  const product = platformDetails[platform];
  const isWindows = platform === 'windows';
  const featureIcons = isWindows
    ? [Video, Layers, Play, Scissors, FolderOpen, Search]
    : [Link2, Video, Layers, FolderOpen, Scissors, ArrowDownToLine];
  return (
    <main id="main">
      <section className="hero platform-hero shell">
        <div className="hero-copy">
          <Launch><p className="availability"><span aria-hidden="true" /> TurboSave for {product.name}</p></Launch>
          <Launch delay={0.06}><h1>{product.headline}</h1></Launch>
          <Launch delay={0.13}>
            <p className="hero-description">{product.intro}</p>
            <p className="platform-requirements">{product.requirements}</p>
          </Launch>
          <Launch className="hero-actions" delay={0.19}>
            <Action href={isWindows ? windows.installer : android.apk} primary>{isWindows ? 'Download installer' : 'Download Open APK'}</Action>
            <a href={isWindows ? windows.portable : android.restricted} className="secondary-download">{isWindows ? 'Portable .exe' : `Restricted APK ${android.version}`} <ArrowDownToLine size={15} aria-hidden="true" /></a>
          </Launch>
          <p className="platform-requirements">
            {isWindows ? windowsTip : androidTip}
          </p>
          {!isWindows && <p className="edition-tip">Open includes YouTube; Restricted excludes YouTube and known adult sites.</p>}
          <p className="platform-requirements">
            {isWindows ? `Version ${windows.version}` : `v${android.version} · Stable`}
            {' · '}<External href={isWindows ? windows.notes : android.notes}>Release notes</External>
          </p>
        </div>
        <AppPreview platform={platform} scenic={platform === 'android'} />
      </section>
      <section className="platform-features shell" aria-labelledby="platform-features-title">
        <Reveal><h2 id="platform-features-title">What you can do</h2></Reveal>
        <div className="platform-feature-grid">
          {product.features.map(([title, description], index) => {
            const Icon = featureIcons[index];
            return <Reveal className="platform-feature" delay={(index % 3) * 0.07} key={title}>
              <Icon size={23} aria-hidden="true" /><h3>{title}</h3><p>{description}</p>
            </Reveal>;
          })}
        </div>
      </section>
      <section className="platform-next shell" aria-labelledby="platform-next-title">
        <Reveal>
          <h2 id="platform-next-title">{isWindows ? 'Set up Windows' : 'Choose your Android edition'}</h2>
          <p>{isWindows
            ? 'The installer and portable build are unsigned. On first launch, connect to the internet so TurboSave can fetch missing tools.'
            : 'Open includes compatible YouTube links. Restricted excludes YouTube and identified adult sources. If you’re updating an existing install, use the same edition.'}</p>
          <a className="text-link" href="/#faq">Installation FAQ <ArrowRight size={16} aria-hidden="true" /></a>
        </Reveal>
      </section>
    </main>
  );
}

const siteIcons = { Video, Social: Play, Audio: Music2, Files: FolderOpen };
const siteMarks = {
  YouTube: 'youtube', Instagram: 'instagram', TikTok: 'tiktok', Facebook: 'facebook',
  'X / Twitter': 'x', Reddit: 'reddit', Vimeo: 'vimeo', Dailymotion: 'dailymotion',
  Streamable: 'streamable', SoundCloud: 'soundcloud', Bandcamp: 'bandcamp',
};

function SiteMark({ name, type = 'Video' }) {
  const Icon = siteIcons[type];
  const file = siteMarks[name];
  return <span className="site-mark">
    {file ? <img src={`/media/brands/${file}.png`} width="32" height="32" alt="" /> : <Icon size={22} aria-hidden="true" />}
  </span>;
}

function SupportedSites() {
  return <main className="shell directory" id="main">
    <Launch className="page-intro">
      <h1>Supported sites</h1>
      <p>Explore the full yt-dlp catalog. Find your site, follow its link, and check availability before you save.</p>
    </Launch>
    <SiteCatalog />
  </main>;
}

const notices = [
  ['TurboSave · GPL-3.0-only', 'License for TurboSave’s original Windows and Android code.', '/licenses/TurboSave-GPL-3.0.txt'],
  ['Windows third-party notices', 'Electron, yt-dlp, FFmpeg, Node.js, and build and installer components.', '/licenses/windows-third-party.md'],
  ['Android · yt-dlp', 'Media extraction engine notice included in the Android app.', '/licenses/android-yt-dlp.txt'],
  ['Android · Python', 'Python runtime notice included in the Android app.', '/licenses/android-python.txt'],
  ['Android · Chaquopy', 'Python integration notice included in the Android app.', '/licenses/android-chaquopy.txt'],
  ['Lago di Braies · CC0 1.0', 'Photo by Luca Bravo. The site uses a cropped monochrome version of the photo credited in the Android project.', '/licenses/android-lake-credit.txt'],
];

function LicensesPage() {
  return (
    <main className="shell directory" id="main">
      <Launch className="page-intro">
        <h1>Licenses and notices</h1>
        <p>Read TurboSave’s license, third-party notices, and the photo credit from the project.</p>
      </Launch>
      <Reveal>
        <ul className="notice-list">
          {notices.map(([title, description, file]) => <li key={file}>
            <span className="platform-icon"><FileText size={22} aria-hidden="true" /></span>
            <div><h2>{title}</h2><p>{description}</p></div>
            <External href={file} aria-label={`Read ${title} (opens in a new tab)`} className="text-link">Read notice <ArrowUpRight size={15} aria-hidden="true" /></External>
          </li>)}
        </ul>
        <External className="text-link" href={repository}>Browse the source on GitHub <ArrowUpRight size={15} aria-hidden="true" /></External>
      </Reveal>
    </main>
  );
}

function LegalPage() {
  return (
    <main className="legal shell" id="main">
      <a className="text-link" href="/#download">Back to downloads <ArrowRight size={15} aria-hidden="true" /></a>
      <Launch>{page === 'privacy' ? (
        <article>
          <h1>Website privacy</h1>
          <p>This notice covers the TurboSave download site.</p>
          <h2>What this site stores</h2>
          <p>The site saves your light or dark theme choice in your browser. It uses no analytics, advertising trackers, cookies, or signup forms. You can clear your theme choice in your browser’s site settings.</p>
          <h2>Downloads and external links</h2>
          <p>GitHub hosts the release files and handles downloads under its own <External href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">privacy statement</External>. When you open a GitHub link, GitHub receives your request.</p>
          <h2>Questions</h2>
          <p>For questions about this site, use the <External href={`${repository}/issues`}>TurboSave issue tracker</External>. GitHub issues are public, so leave out personal information.</p>
        </article>
      ) : (
        <article>
          <h1>Terms of use</h1>
          <p>This site links to the TurboSave installers and APKs published on GitHub.</p>
          <h2>Software license</h2>
          <p>TurboSave is available under the GNU General Public License v3.0. See the <a href="/licenses.html">licenses and notices</a> for the full text and component notices.</p>
          <h2>Using TurboSave</h2>
          <p>Save media you own or have permission to download. Follow applicable law and the terms of the services you use.</p>
        </article>
      )}</Launch>
    </main>
  );
}

function Footer() {
  return (
    <footer className="footer shell">
      <a className="brand" href="/">
        <img src="/media/turbosave.svg" alt="" width="26" height="26" />
        TurboSave
      </a>
      <nav aria-label="Footer navigation">
        <a href="/#download">Downloads</a>
        <a href="/#faq">FAQ</a>
        <a href="/privacy.html">Privacy</a>
        <a href="/terms.html">Terms</a>
        <a href="/licenses.html">Licenses</a>
        <External href={repository}>GitHub <ArrowUpRight size={13} aria-hidden="true" /></External>
      </nav>
    </footer>
  );
}

function Page() {
  switch (page) {
    case 'home':
      return <main id="main"><Hero /><WelcomeNote /><SiteStrip /><ScrollWalkthrough /><FeatureShowcase /><Downloads /><Faq /></main>;
    case 'windows':
    case 'android':
      return <PlatformPage platform={page} />;
    case 'sites':
      return <SupportedSites />;
    case 'licenses':
      return <LicensesPage />;
    default:
      return <LegalPage />;
  }
}

function App() {
  useLayoutEffect(() => {
    // A direct fragment URL can arrive before React has mounted its target.
    const navigation = performance.getEntriesByType('navigation')[0];
    if (location.hash && navigation?.type === 'navigate') {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }
  }, []);

  useSmoothScroll();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <Page />
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
