import { lazy, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import Header from './Components/Header/Header';
import Footer from './Components/Footer/Footer';
import MainPage from './Components/Main_page/Main_page';
import FloatingWhatsApp from './Components/Floating/FloatingWhatsApp';
import StickyMobileBar from './Components/Floating/StickyMobileBar';
import ExitIntentPopup from './Components/Floating/ExitIntentPopup';
import ScrollToTop from './Components/Floating/ScrollToTop';
import Blog from './Components/Blog/Blog';
import Finance from './Components/Finance/Finance';

const CookieConsent = lazy(() => import('./Components/Main_page/CookieConsent'));

function App({ pathname }: { pathname?: string }) {
  const { t } = useTranslation();
  const path = pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const isBlog = path === '/blog' || path.startsWith('/blog/');
  const isFinance = path === '/finance' || path.startsWith('/finance/');

  return (
    <div className="App">
      <a href="#main-content" className="skip-nav">
        {t('a11y.skipToContent', 'Skip to main content')}
      </a>
      <Header />
      {isFinance ? <Finance /> : isBlog ? <Blog pathname={path} /> : <MainPage />}
      <Footer />
      {/* Floating layer - mounted at the app root so position:fixed always
          anchors to the viewport, not a transformed/scrolled parent. */}
      <FloatingWhatsApp />
      <StickyMobileBar />
      <ScrollToTop />
      <ExitIntentPopup />
      <Suspense fallback={null}>
        <CookieConsent />
      </Suspense>
    </div>
  );
}

export default App;
