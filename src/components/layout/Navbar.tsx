import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { navItems } from '@/data/content';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `nav-link-melk${isActive ? ' active' : ''}`;

  return (
    <header
      className={`site-header${scrolled || menuOpen ? ' site-header-solid' : ''}`}
    >
      <div className="container-melk d-flex align-items-center justify-content-between py-3">
        <Link to="/" className="brand" aria-label="MELKORAA home">
          <span className="brand-mark" aria-hidden="true">
            M
          </span>
          <span className="brand-word">MELKORAA</span>
        </Link>

        <nav className="d-none d-lg-flex align-items-center gap-4" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={navClass} end={item.path === '/'}>
              {item.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn-melk btn-melk-primary btn-sm-melk">
            Start a Project
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </nav>

        <button
          type="button"
          className="menu-toggle d-lg-none"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-menu d-lg-none"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <div className="container-melk d-flex flex-column gap-1 pb-4">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index }}
                >
                  <NavLink
                    to={item.path}
                    className={navClass}
                    end={item.path === '/'}
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
              <Link
                to="/contact"
                className="btn-melk btn-melk-primary mt-3 align-self-start"
              >
                Start a Project
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
