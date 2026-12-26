import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Globe, Search } from 'lucide-react';

const pageSize = 48;
const source = 'https://github.com/yt-dlp/yt-dlp/blob/master/supportedsites.md';

function SiteLogo({ site }) {
  const [failed, setFailed] = useState(false);
  return <span className="site-mark">
    {site.logo && !failed
      ? <img src={`/data/yt-dlp/${site.logo}`} width="32" height="32" alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} />
      : <Globe size={22} aria-hidden="true" />}
  </span>;
}

export default function SiteCatalog() {
  const [catalog, setCatalog] = useState(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [search, setSearch] = useState(() => new URLSearchParams(location.search).get('q') ?? '');
  const [page, setPage] = useState(1);
  useEffect(() => {
    const controller = new AbortController();
    setError(false);
    fetch('/data/yt-dlp/sites.json', { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('Catalog unavailable'); return response.json(); })
      .then(setCatalog)
      .catch(error => { if (error.name !== 'AbortError') setError(true); });
    return () => controller.abort();
  }, [attempt]);
  const matches = useMemo(() => {
    const terms = search.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return (catalog?.sites ?? []).filter(site => {
      const text = `${site.name} ${site.domain ?? ''}`.toLowerCase();
      return terms.every(term => text.includes(term));
    });
  }, [catalog, search]);
  const pages = Math.max(1, Math.ceil(matches.length / pageSize));
  const current = Math.min(page, pages);
  const visible = matches.slice((current - 1) * pageSize, current * pageSize);
  function changeSearch(value) {
    setSearch(value);
    setPage(1);
    const url = new URL(location.href);
    if (value) url.searchParams.set('q', value); else url.searchParams.delete('q');
    history.replaceState(null, '', url);
  }
  function navigate(next) {
    setPage(next);
    document.getElementById('catalog-controls')?.scrollIntoView({ block: 'start' });
  }
  return <>
    <div className="directory-bar" id="catalog-controls">
      <label className="directory-search"><Search size={20} aria-hidden="true" />
        <span className="visually-hidden">Search all supported sites</span>
        <input type="search" placeholder="Search site names or domains" value={search} onChange={event => changeSearch(event.target.value)} />
      </label>
      <p role="status">{catalog ? `${matches.length.toLocaleString()} of ${catalog.count.toLocaleString()} entries` : error ? 'Catalog unavailable' : 'Loading catalog…'}</p>
    </div>
    {error && <p className="empty-sites">Could not load the catalog. <button onClick={() => setAttempt(value => value + 1)}>Try again</button></p>}
    <ul className="catalog-grid" aria-label="yt-dlp supported sites">
      {visible.map(site => <li key={site.id}>
        <SiteLogo site={site} />
        <div className="catalog-site-copy">
          <h2>{site.domain
            ? <a href={`https://${site.domain}/`} target="_blank" rel="noopener noreferrer" aria-label={`${site.name} (opens in a new tab)`}>{site.name}<ArrowUpRight size={14} aria-hidden="true" /></a>
            : site.name}</h2>
          <p className="site-domain">{site.domain ?? 'No publisher URL available'}</p>
          {site.broken && <span className="catalog-broken">Reported broken by yt-dlp</span>}
        </div>
      </li>)}
    </ul>
    {catalog && matches.length === 0 && <p className="empty-sites">No entries match “{search.trim()}”. <button onClick={() => changeSearch('')}>Clear search</button></p>}
    {catalog && matches.length > 0 && <nav className="catalog-pagination" aria-label="Catalog pages">
      <button type="button" disabled={current === 1} onClick={() => navigate(current - 1)}><ChevronLeft size={18} aria-hidden="true" />Previous</button>
      <span>Page {current} of {pages}</span>
      <button type="button" disabled={current === pages} onClick={() => navigate(current + 1)}>Next<ChevronRight size={18} aria-hidden="true" /></button>
    </nav>}
    <div className="directory-note">
      <h2>About this catalog</h2>
      <p>This yt-dlp snapshot includes site, playlist, live-stream, and search extractors; several entries can belong to the same service. Support varies by link, region, TurboSave edition, and installed engine version. A listing does not guarantee that every link works.</p>
      <p>Publisher favicons appear where available; a globe marks entries without a saved icon. Site links open in a new tab. Use media you own or have permission to download.</p>
      <a className="text-link" href={source} target="_blank" rel="noopener noreferrer">View the upstream catalog <ArrowUpRight size={15} aria-hidden="true" /></a>
    </div>
  </>;
}
