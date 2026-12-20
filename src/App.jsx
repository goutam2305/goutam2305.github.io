import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from '@phosphor-icons/react/dist/csr/ArrowUp';
import { AboutPage, NotFoundPage, ProjectPage, ToolsPage } from './pages';
import { parseRoute, projects } from './projects';
import { ArrowUpRight } from '@phosphor-icons/react/dist/csr/ArrowUpRight';
import { useTheme } from './useTheme';
import { DocumentationPage } from './DocumentationPage';
import { LibraryDocumentationPage } from './components/LibraryGuide';
import { scrollToChapter } from './chapterNavigation';
import { WorkshopScene, useWorkshopMotion } from './components/WorkshopScene';
import { TermsPage } from './TermsPage';
import { ContactPage } from './components/ContactPage';
import { site } from './site';

export function App() {
  const [hash, setHash] = useState(() => window.location.hash);
  const [filter, setFilter] = useState('all');
  const [theme, toggleTheme] = useTheme();
  const sceneMotion = useWorkshopMotion();
  const main = useRef(null);
  const firstRender = useRef(true);
  const route = parseRoute(hash);
  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  useEffect(() => {
    if (route.page === 'web') { window.location.replace(route.url); return; }
    const label = route.page === 'project' ? route.project.name : route.page === 'product-documentation' ? `${route.project.name} documentation` : route.page === 'documentation' ? 'E-Z Topology documentation' : route.page === 'about' ? 'About me' : route.page === 'contact' ? 'Contact' : route.page === 'terms' ? 'Software terms' : route.page === 'not-found' ? 'Page not found' : 'Tools';
    document.title = route.page === 'tools' ? 'GOUTAM Lab' : `${label} — GOUTAM Lab`;
    if (firstRender.current) { firstRender.current = false; if (!(['documentation', 'product-documentation'].includes(route.page) && route.section)) return; }
    window.scrollTo({ top: 0, behavior: 'instant' });
    main.current?.focus({ preventScroll: true });
    if (['documentation', 'product-documentation'].includes(route.page) && route.section) {
      let active = true;
      let frame = 0;
      // Font metrics can reflow every preceding chapter after an early jump.
      Promise.resolve(document.fonts?.ready).then(() => {
        if (active) frame = window.requestAnimationFrame(() => scrollToChapter(route.section));
      });
      return () => { active = false; window.cancelAnimationFrame(frame); };
    }
  }, [hash]);
  const featured = projects[0];
  const backToTop = () => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
    main.current?.focus({ preventScroll: true });
  };
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content" onClick={(event) => { event.preventDefault(); main.current?.focus(); }}>Skip to content</a>
      <WorkshopScene theme={theme} toggleTheme={toggleTheme} motion={sceneMotion} page={route.page === 'product-documentation' ? 'documentation' : route.page} filter={filter} onFilterChange={setFilter}>
      <main className="site-main" id="main-content" ref={main} tabIndex={-1}>
        <div className="page-view" key={route.page}>
        {route.page === 'tools' && <ToolsPage filter={filter} setFilter={setFilter} />}
        {route.page === 'project' && <ProjectPage project={route.project} />}
        {route.page === 'about' && <AboutPage />}
        {route.page === 'contact' && <ContactPage key={route.topic} topic={route.topic} />}
        {route.page === 'terms' && <TermsPage />}
        {route.page === 'documentation' && <DocumentationPage section={route.section} />}
        {route.page === 'product-documentation' && <LibraryDocumentationPage project={route.project} section={route.section} />}
        {route.page === 'not-found' && <NotFoundPage />}
        </div>
      </main>
      </WorkshopScene>
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-identity">
            <span className="footer-wordmark">GOUTAM Lab<span className="brand-cursor" aria-hidden="true">_</span></span>
            {featured && <div className="footer-featured"><h2>New from the lab</h2><p><b>{featured.name}</b> · {featured.badge}</p><a className="footer-cta" href={`#/tools/${featured.id}`}>Take a look <ArrowUpRight size={16} aria-hidden="true" /></a></div>}
          </div>
          <nav className="footer-col" aria-label="Footer: explore"><h2>Explore</h2><a href="#/">Projects and tools</a><a href="#/about">About me</a><a href="#/contact">Contact</a></nav>
          <nav className="footer-col" aria-label="Footer: help"><h2>Help</h2>{projects.map((item) => <a key={item.id} href={item.documentationUrl}>{item.name} guide</a>)}<a className="footer-terms" href="#/terms">Software terms</a></nav>
          <nav className="footer-col" aria-label="Footer: community"><h2>Community</h2><a href={site.youtubeUrl} target="_blank" rel="noopener noreferrer">YouTube</a><a href={site.discordUrl} target="_blank" rel="noopener noreferrer">Discord</a>{site.kofiUrl && <a href={site.kofiUrl} target="_blank" rel="noopener noreferrer">Support ☕</a>}</nav>
        </div>
        <div className="footer-bar"><div className="footer-bar-inner"><small>© {new Date().getFullYear()} GOUTAM Lab · Made one tool at a time.</small><button className="back-to-top" onClick={backToTop} aria-label="Back to top" title="Back to top"><span>Back to top</span><ArrowUp size={20} aria-hidden="true" /></button></div></div>
      </footer>
    </div>
  );
}
