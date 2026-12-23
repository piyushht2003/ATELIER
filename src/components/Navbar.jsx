import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { EDITORIAL_EASE } from './Reveal';

const NAV_ITEMS = [
  { label: 'Projects', to: '/projects', sectionId: 'projects' },
  { label: 'Studio', to: '/studio', sectionId: 'studio' },
  { label: 'Services', to: '/services', sectionId: 'services' },
  { label: 'Journal', to: '/journal', sectionId: 'journal' },
  { label: 'Contact', to: '/#contact', sectionId: 'contact' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const isHome = pathname === '/';
  const isProjectDetail = pathname.startsWith('/projects/') && pathname !== '/projects';
  const hasDarkHero = isHome || isProjectDetail;
  const transparentMode = hasDarkHero && !scrolled && !mobileOpen;

  const headerClasses = mobileOpen
    ? 'bg-[#171715] border-[#2E2D29] text-[#F4F1EA]'
    : transparentMode
    ? 'bg-transparent border-transparent text-[#F4F1EA]'
    : 'bg-[#F5F3EF] md:bg-[#F5F3EF]/95 border-[#D9D5CE]/80 text-[#20201D] md:backdrop-blur-md';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
      if (isHome && window.scrollY < window.innerHeight * 0.55) {
        setActiveSection('');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  useEffect(() => {
    if (!isHome) {
      setActiveSection('');
      return;
    }
    const ids = ['studio', 'projects', 'services', 'journal', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (item, e) => {
    if (item.label === 'Contact') {
      e.preventDefault();
      setMobileOpen(false);
      if (isHome) {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/#contact');
      }
      return;
    }
    setMobileOpen(false);
  };

  const isActive = (item) => {
    if (item.label === 'Contact') return isHome && activeSection === 'contact';
    if (pathname === item.to || pathname.startsWith(`${item.to}/`)) return true;
    return isHome && activeSection === item.sectionId;
  };

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.1, ease: EDITORIAL_EASE }}
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-[background-color,color,border-color] duration-300 ease-out ${headerClasses}`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-[1600px] items-center justify-between px-5 sm:px-6 md:px-10 lg:px-14">
          <Link
            to="/"
            className="font-editorial text-[1.35rem] sm:text-[1.6rem] tracking-[0.18em] sm:tracking-[0.22em] font-medium uppercase leading-none transition-opacity duration-300 hover:opacity-70"
            aria-label="ATELIER Home"
          >
            ATELIER
          </Link>

          <nav className="hidden lg:flex items-center gap-10" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={(e) => handleNavClick(item, e)}
                  className={`group relative py-1 text-[11px] uppercase tracking-[0.2em] font-medium transition-opacity duration-300 ${
                    active ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  {item.label}
                  {/* Hover underline reveal */}
                  {!active && (
                    <span
                      className={`absolute left-0 right-0 -bottom-1 h-[1px] origin-left scale-x-0 transition-transform duration-400 ease-out group-hover:scale-x-100 ${
                        transparentMode ? 'bg-[#F4F1EA]/80' : 'bg-[#20201D]/80'
                      }`}
                    />
                  )}
                  {/* Active shared layout underline */}
                  {active && (
                    <motion.span
                      layoutId="nav-active-line"
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className={`absolute left-0 right-0 -bottom-1 h-[1px] ${
                        transparentMode ? 'bg-[#F4F1EA]' : 'bg-[#20201D]'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center">
            <button
              type="button"
              onClick={() => {
                if (isHome) {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                } else {
                  navigate('/#contact');
                }
              }}
              className={`group inline-flex items-center gap-2 border px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] font-medium transition-all duration-300 cursor-pointer ${
                transparentMode
                  ? 'border-[#F4F1EA]/45 text-[#F4F1EA] hover:bg-[#F4F1EA] hover:text-[#171715]'
                  : 'border-[#20201D]/30 text-[#20201D] hover:bg-[#20201D] hover:text-[#F5F3EF]'
              }`}
            >
              Inquire
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-end cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  className="inline-flex items-center justify-center"
                  initial={{ rotate: -45, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 45, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-6 w-6 stroke-[1.5]" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  className="inline-flex items-center justify-center"
                  initial={{ rotate: 45, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -45, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-6 w-6 stroke-[1.5]" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between gap-10 bg-[#171715] px-5 sm:px-6 pt-20 pb-10 text-[#F4F1EA] lg:hidden overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <nav className="flex flex-col">
              {NAV_ITEMS.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: 0.08 + i * 0.055, duration: 0.45, ease: EDITORIAL_EASE }}
                >
                  <Link
                    to={item.to}
                    onClick={(e) => handleNavClick(item, e)}
                    className="flex items-baseline justify-between border-b border-[#2E2D29] py-4 sm:py-5"
                  >
                    <span className="font-editorial text-[2.1rem] sm:text-4xl font-light tracking-tight leading-none">
                      {item.label}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#A9A59C]">
                      0{i + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.35, duration: 0.45, ease: EDITORIAL_EASE }}
              className="space-y-4"
            >
              <p className="eyebrow text-[#A9A59C]">Studio Enquiries</p>
              <a
                href="mailto:studio@atelier-architecture.example"
                className="block text-sm text-[#F4F1EA]/90 hover:text-[#A18C73] transition-colors"
              >
                studio@atelier-architecture.example
              </a>
              <p className="text-xs text-[#A9A59C]">Zurich · Copenhagen (Fictional Portfolio Studio)</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
