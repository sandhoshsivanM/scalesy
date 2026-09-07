import type { RouteRecord } from 'vite-react-ssg';
import App from './App';
import Home from './pages/Home';
import Work from './pages/Work';
import WorkDetail from './pages/WorkDetail';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Insights from './pages/Insights';
import InsightDetail from './pages/InsightDetail';
import ContactPage from './pages/ContactPage';
import ThankYou from './pages/ThankYou';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';

// Direct component routes (no React Router `lazy`) — vite-react-ssg still
// code-splits each route's bundle by module graph, and this avoids the
// data-router static-loader-data fetch path that broke hydration.
export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, Component: Home },
      { path: 'about', Component: About },
      { path: 'services', Component: Services },
      { path: 'services/:slug', Component: ServiceDetail },
      { path: 'work', Component: Work },
      { path: 'work/:slug', Component: WorkDetail },
      { path: 'insights', Component: Insights },
      { path: 'insights/:slug', Component: InsightDetail },
      { path: 'contact', Component: ContactPage },
      { path: 'thank-you', Component: ThankYou },
      { path: 'privacy', Component: Privacy },
      { path: 'terms', Component: Terms },
      { path: '*', Component: NotFound },
    ],
  },
];
