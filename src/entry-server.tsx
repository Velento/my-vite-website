/**
 * Server entry — used only at build time by scripts/prerender.mjs.
 *
 * Renders the app to a static HTML string per supported language so the browser
 * (and crawlers) get above-the-fold content in the right language before the
 * client JS boots. The client adopts the markup via `hydrateRoot` when the
 * detected language matches the page's `data-prerender-lang`, otherwise it does
 * a clean `createRoot` render (see src/main.tsx).
 *
 * All locale bundles are loaded once into the i18next singleton; each call to
 * `render(lng)` switches the active language before serialising.
 */

import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import i18n from 'i18next';
import App from './App';
import type { TranslationKey } from './i18n/keys';
import ru from './i18n/locales/ru';
import pl from './i18n/locales/pl';
import ua from './i18n/locales/ua';
import en from './i18n/locales/en';
import by from './i18n/locales/by';
import { BLOG_DESCRIPTION, BLOG_TITLE, blogPosts, getBlogPost } from './blog/posts';

export const FINANCE_ROUTE = {
  path: '/finance/',
  title: 'Legal Line Finance - профессиональный учёт в твоей нише',
  description:
    'Бухгалтерия предпринимателей разных сфер в Польше: JDG и spółki, налоги, кадры, KSeF. Десять лет опыта учёта, например бьюти-бизнеса и общепита. Первая консультация бесплатная.',
};

export const BLOG_ROUTES = [
  { path: '/blog/', title: `${BLOG_TITLE} | Legal Line`, description: BLOG_DESCRIPTION },
  ...blogPosts.map((post) => ({
    path: `/blog/${post.slug}/`,
    title: `${post.title} | Legal Line`,
    description: post.description,
  })),
];

const locales = { ru, pl, ua, en, by };
export type PrerenderLang = keyof typeof locales;
export const PRERENDER_LANGS = Object.keys(locales) as PrerenderLang[];

export type RenderResult = {
  /** Serialised app markup for the #root container. */
  html: string;
  /** Localised <title>. */
  title: string;
  /** Localised meta description. */
  description: string;
  /** Localised FAQ entries, for the FAQPage JSON-LD. */
  faq: { q: string; a: string }[];
};

const FAQ_COUNT = 5;

let initialized = false;

async function ensureLanguage(lng: PrerenderLang): Promise<void> {
  if (!initialized) {
    await i18n.use(initReactI18next).init({
      resources: Object.fromEntries(
        Object.entries(locales).map(([key, value]) => [
          key,
          { translation: value as Record<string, unknown> },
        ])
      ),
      lng,
      fallbackLng: 'ru',
      interpolation: { escapeValue: false },
    });
    initialized = true;
  } else {
    await i18n.changeLanguage(lng);
  }
}

export async function render(lng: PrerenderLang = 'ru', pathname = '/'): Promise<RenderResult> {
  await ensureLanguage(lng);

  const html = renderToString(
    <StrictMode>
      <I18nextProvider i18n={i18n}>
        <App pathname={pathname} />
      </I18nextProvider>
    </StrictMode>
  );

  const blogRoute =
    pathname === FINANCE_ROUTE.path
      ? FINANCE_ROUTE
      : BLOG_ROUTES.find((route) => route.path === pathname);
  const slug = pathname.replace(/^\/blog\//, '').replace(/\/$/, '');
  const post = slug ? getBlogPost(slug) : undefined;

  return {
    html,
    title: blogRoute ? blogRoute.title : i18n.t('seo.title'),
    description: post
      ? post.description
      : blogRoute
        ? blogRoute.description
        : i18n.t('seo.description'),
    faq: Array.from({ length: FAQ_COUNT }, (_, i) => ({
      q: i18n.t(`faq.${i}.q` as TranslationKey),
      a: i18n.t(`faq.${i}.a` as TranslationKey),
    })),
  };
}
