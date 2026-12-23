import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { homeAssetPaths, homeDesktopNavigationLinks } from '../../content/home';
import { HomeMenuOverlay } from './HomeMenuOverlay';

const EASE: [number, number, number, number] = [0, 0, 0.58, 1];
const DURATION = 0.3;

export function HomeHeader() {
  const { pathname, hash } = useLocation();
  const hasWhiteHeader =
    pathname === '/services' ||
    pathname === '/careers' ||
    pathname === '/about' ||
    pathname === '/contact' ||
    pathname.replace(/\/$/, '') === '/privacy-policy' ||
    pathname === '/portfolio' ||
    pathname.startsWith('/portfolio/');
  function isCurrent(link: (typeof homeDesktopNavigationLinks)[number]) {
    const [path, anchor] = link.href.split('#');
    if (anchor) return pathname === path && hash === `#${anchor}`;
    return pathname === path || pathname.startsWith(`${path}/`);
  }
  const [menuHover, setMenuHover] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const showArrow = menuHover || menuOpen;
  const dotRotation = menuOpen ? 135 : menuHover ? 90 : 0;

  return (
    <header
      className={`left-0 right-0 top-0 z-50 transition-all duration-300 ${
        menuOpen
          ? 'fixed bg-transparent'
          : hasWhiteHeader
            ? 'relative bg-white'
            : 'relative bg-[#F5F5FD]'
      }`}
    >
      <div className="relative z-50 mx-auto flex max-w-[1440px] items-center justify-between px-4 py-8 md:px-[70px]">
        <a
          className="inline-flex items-center"
          href="/"
          aria-label="SprintLab Digital home"
          onClick={() => setMenuOpen(false)}
        >
          <img
            alt="SprintLab Digital"
            className="h-7 w-auto sm:h-8"
            src={menuOpen ? homeAssetPaths.logoWhite : homeAssetPaths.logo}
          />
        </a>

        <nav aria-label="Primary" className={menuOpen ? 'hidden' : 'hidden lg:block'}>
          <ul className="flex items-center gap-5 xl:gap-8">
            {homeDesktopNavigationLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  aria-current={isCurrent(link) ? 'page' : undefined}
                  style={
                    isCurrent(link)
                      ? {
                          background: '#F5F5FD',
                          color: '#442C86',
                          borderRadius: 999,
                          padding: '10px 16px',
                          fontWeight: 600,
                        }
                      : undefined
                  }
                  className="font-['IBM_Plex_Sans'] whitespace-nowrap text-center text-base xl:text-[18px] font-normal leading-[1.4] tracking-normal text-[#363636] transition-colors duration-200 hover:text-[#442C86] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#442C86]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <motion.button
          className={`${menuOpen ? 'inline-flex' : 'inline-flex lg:hidden'} items-center cursor-pointer gap-3 rounded-full py-3 pl-5 pr-2 text-sm font-bold uppercase tracking-[0.08em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
            menuOpen
              ? 'bg-white text-black focus-visible:outline-white'
              : 'bg-black text-white hover:bg-neutral-900 focus-visible:outline-black'
          }`}
          type="button"
          onMouseEnter={() => setMenuHover(true)}
          onMouseLeave={() => setMenuHover(false)}
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: DURATION, ease: EASE }}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>

          <motion.span
            className={`relative inline-flex size-8 items-center justify-center rounded-full transition-colors duration-300 ${
              menuOpen ? 'bg-neutral-200' : 'bg-[#363636]'
            }`}
            animate={{ scale: showArrow ? 1.0958 : 1 }}
            transition={{ duration: DURATION, ease: EASE }}
          >
            <motion.span
              className="flex flex-col items-center gap-[2.67px]"
              animate={{ rotate: dotRotation }}
              transition={{ duration: DURATION, ease: EASE }}
            >
              <span
                className={`size-2 rounded-full transition-colors duration-300 ${
                  menuOpen ? 'bg-black' : 'bg-white'
                }`}
              />
              <span
                className={`size-2 rounded-full transition-colors duration-300 ${
                  menuOpen ? 'bg-black' : 'bg-white'
                }`}
              />
            </motion.span>
          </motion.span>
        </motion.button>
      </div>

      <AnimatePresence>
        {menuOpen ? <HomeMenuOverlay onClose={() => setMenuOpen(false)} /> : null}
      </AnimatePresence>
    </header>
  );
}
