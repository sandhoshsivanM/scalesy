import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import './styles/global.css';
import './styles/components.css';
import './styles/motion.css';
import { ThemeProvider } from './providers/ThemeProvider';
import { SmoothScrollProvider, useSmoothScroll } from './providers/SmoothScrollProvider';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StickyCTA } from './components/StickyCTA';
import { ChatWidget } from './components/ChatWidget';
import { Preloader } from './sections/Preloader';
import { trackPageView } from './lib/analytics';

function RouteEffects() {
  const { pathname, hash } = useLocation();
  const { scrollTo } = useSmoothScroll();

  // One GA4 page_view per route, including the landing page (index.html sets
  // send_page_view: false). Deferred a tick so <Seo> has swapped document.title
  // — otherwise every view is reported under the previous page's title.
  useEffect(() => {
    const id = window.setTimeout(() => trackPageView(pathname), 0);
    return () => window.clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    // Previously this just returned, so a cross-route hash (/#services clicked
    // from /work) landed at the top of the homepage and never scrolled. Defer
    // one tick so the destination route has painted and the target exists.
    const id = window.setTimeout(() => {
      scrollTo(hash, -(HEADER_OFFSET + 24));
    }, 0);
    return () => window.clearTimeout(id);
  }, [pathname, hash, scrollTo]);

  return null;
}

/** Matches --header-h-min in components.css. */
const HEADER_OFFSET = 66;

export default function App() {
  return (
    <ThemeProvider>
      <SmoothScrollProvider>
        <Preloader />
        <RouteEffects />
        <a href="#main" className="skip-link">
            Skip to content
          </a>
        <Header />
        <main id="main">
            <Outlet />
        </main>
        <Footer />
        <StickyCTA />
        <ChatWidget />
      </SmoothScrollProvider>
    </ThemeProvider>
  );
}
