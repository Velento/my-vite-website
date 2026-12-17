import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { ReactElement } from 'react';

// Inline SVG icons — small, sharp, currentColor-friendly. One per category
// so the mobile slide-out menu has a clear visual hierarchy.
const Icon = {
  price: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  ),
  star: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  gift: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 12 20 22 4 22 4 12" />
      <rect x="2" y="7" width="20" height="5" />
      <line x1="12" y1="22" x2="12" y2="7" />
      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
    </svg>
  ),
  briefcase: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
  users: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  info: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  ),
  book: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  send: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  ),
} satisfies Record<string, ReactElement>;

const MENU_ITEMS = [
  { href: '/#pricelist', key: 'menu.pricelist', icon: Icon.price },
  { href: '/#advantages', key: 'menu.advantages', icon: Icon.star },
  { href: '/#promotions', key: 'menu.promotions', icon: Icon.gift },
  { href: '/#services', key: 'menu.services', icon: Icon.briefcase },
  { href: '/#about', key: 'menu.about', icon: Icon.users },
  { href: '/#footer', key: 'menu.contact', icon: Icon.info },
  { href: '/blog/', key: 'menu.blog', icon: Icon.book },
  { href: '/#leedform', key: 'menu.feedback', icon: Icon.send },
] as const;

const SECTION_IDS = MENU_ITEMS.filter((item) => item.href.startsWith('/#')).map((item) =>
  item.href.slice(2)
);

/**
 * Scrollspy: returns the id of the section currently under the header so the
 * nav can highlight it. Queries the DOM on each (rAF-throttled) scroll, so it
 * stays correct even as lazy sections mount in below the fold.
 */
function useActiveSection(): string {
  const [active, setActive] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    let ticking = false;

    const compute = () => {
      ticking = false;
      const threshold = 140; // a little below the sticky header
      let current = '';
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      if (atBottom) {
        current = SECTION_IDS[SECTION_IDS.length - 1] ?? '';
      } else {
        for (const id of SECTION_IDS) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= threshold) current = id;
        }
      }
      setActive(current);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return active;
}

type MenuProps = {
  /** When true, renders as a vertical column (used inside the mobile burger panel). */
  vertical?: boolean;
  /** Optional callback fired when an item is clicked — used to close the burger panel. */
  onItemClick?: () => void;
};

const horizontalLink =
  // Premium nav link: a soft rounded pill with a faint gold wash on hover and
  // a subtle icon scale. Matches the mobile slide-out menu, so navigation
  // reads the same across breakpoints.
  'group inline-flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-[0.875rem] font-semibold uppercase tracking-[0.09em] text-[var(--color-primary)] transition-colors duration-200 hover:bg-[var(--color-accent-subtle)] hover:text-[var(--color-accent)] max-lg:gap-1.5 max-lg:px-2.5 max-lg:text-[0.75rem] max-lg:tracking-[0.06em]';

const verticalLink =
  'group grid w-full grid-cols-[40px_1fr_40px] items-center gap-3 rounded-xl bg-[var(--color-bg-alt)] px-4 py-4 text-[0.95rem] font-semibold uppercase tracking-[0.08em] text-[var(--color-primary)] transition-[background-color,color,transform] duration-200 hover:bg-[var(--color-accent-subtle)] hover:text-[var(--color-accent)] active:scale-[0.98]';

const Menu = ({ vertical = false, onItemClick }: MenuProps) => {
  const { t } = useTranslation();
  const activeHref = useActiveSection();

  if (vertical) {
    return (
      <nav className="w-full" aria-label="Mobile navigation">
        <ul className="m-0 flex w-full list-none flex-col items-stretch gap-2 p-0">
          {MENU_ITEMS.map(({ href, key, icon }) => {
            const isActive = href === `/#${activeHref}`;
            return (
              <li key={key}>
                <a
                  href={href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`${verticalLink}${isActive ? ' bg-[var(--color-accent-subtle)] text-[var(--color-accent)]' : ''}`}
                  onClick={onItemClick}
                >
                  {/* Gold-tinted icon chip — solid gold when the section is active. */}
                  <span
                    className={`flex h-9 w-9 items-center justify-center justify-self-start rounded-lg transition-colors duration-200 [&>svg]:h-[18px] [&>svg]:w-[18px] ${
                      isActive
                        ? 'bg-[var(--color-accent)] text-white'
                        : 'bg-[rgba(184,148,62,0.12)] text-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-white'
                    }`}
                    aria-hidden="true"
                  >
                    {icon}
                  </span>
                  {/* Centered label, bracketed by the icon and chevron. */}
                  <span className="text-center">{t(key)}</span>
                  {/* Chevron stays visible (touch has no hover) as a tap cue. */}
                  <span
                    className={`justify-self-end text-[var(--color-accent)] transition-[opacity,transform] duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 ${
                      isActive ? 'opacity-100' : 'opacity-40'
                    }`}
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-[14px] w-[14px]"
                    >
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  return (
    <nav
      className={[
        // Hidden on mobile (replaced by Burger). On md+ becomes the main nav.
        'hidden md:block w-full',
        'border-b border-[var(--color-border-light)]',
        'bg-gradient-to-b from-white to-[var(--color-bg-alt)]',
        'shadow-[0_1px_0_rgba(0,0,0,0.02)]',
      ].join(' ')}
      aria-label="Main navigation"
    >
      {/* Outer flex container centers the inline-flex list. Using inline-flex
          on the <ul> means it sizes to its content (not max-width), so items
          form a tight centered group instead of stretching edge-to-edge. */}
      <div className="flex w-full justify-center px-[var(--content-padding)] py-4">
        <ul
          className={[
            'm-0 inline-flex list-none flex-wrap items-center justify-center',
            'gap-x-3 gap-y-1.5 lg:gap-x-5',
            'max-w-full p-0',
          ].join(' ')}
        >
          {MENU_ITEMS.map(({ href, key, icon }) => {
            const isActive = href === `/#${activeHref}`;
            return (
              <li key={key}>
                <a
                  href={href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`${horizontalLink}${isActive ? ' bg-[var(--color-accent-subtle)] text-[var(--color-accent)]' : ''}`}
                  onClick={onItemClick}
                >
                  <span
                    className={`inline-flex h-[18px] w-[18px] align-[-3px] text-[var(--color-accent)] transition-transform duration-200 [&>svg]:h-full [&>svg]:w-full ${
                      isActive ? 'scale-110' : 'group-hover:scale-110'
                    }`}
                    aria-hidden="true"
                  >
                    {icon}
                  </span>
                  <span>{t(key)}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default Menu;
