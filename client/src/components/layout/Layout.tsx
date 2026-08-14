import { Link, Outlet, useLocation } from 'react-router-dom';
import { FileText, BarChart, PenTool, Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeProvider';
import { Logo } from '../ui/Logo';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export const Layout = () => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Builder', path: '/builder', icon: FileText },
    { name: 'ATS Score', path: '/ats', icon: BarChart },
    { name: 'Cover Letter', path: '/cover-letter', icon: PenTool },
  ];

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-200">
      {/* ── Navbar ── */}
      <header className="sticky top-0 z-50 bg-dark-bg/80 backdrop-blur-lg border-b border-dark-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 text-xl font-bold text-text-main hover:opacity-80 transition-opacity">
            <Logo className="w-7 h-7 text-primary-500" />
            <span className="tracking-tight">ResumeForge</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            <nav className="flex gap-0.5">
              {navLinks.map((link) => {
                const isActive = location.pathname.startsWith(link.path);
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                      isActive 
                        ? 'text-primary-500 bg-primary-500/8' 
                        : 'text-text-muted hover:text-text-main hover:bg-dark-border/40'
                    }`}
                  >
                    <Icon size={15} />
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="h-5 w-px bg-dark-border mx-3" />

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-text-muted hover:text-text-main hover:bg-dark-border/40 transition-all duration-150"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -30, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 30, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                  className="block"
                >
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>

          {/* Mobile nav toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-text-muted hover:text-text-main transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-text-muted hover:text-text-main transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-dark-border/60 bg-dark-bg/95 backdrop-blur-lg overflow-hidden"
            >
              <div className="px-4 py-3 space-y-1">
                {navLinks.map((link) => {
                  const isActive = location.pathname.startsWith(link.path);
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? 'text-primary-500 bg-primary-500/8'
                          : 'text-text-muted hover:text-text-main hover:bg-dark-border/40'
                      }`}
                    >
                      <Icon size={16} />
                      <span>{link.name}</span>
                    </Link>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* ── Main ── */}
      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className={`h-full ${location.pathname !== '/' ? 'max-w-7xl mx-auto p-4 md:p-6 lg:p-8' : ''}`}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-dark-border/60 bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col items-center md:items-start gap-2">
              <Link to="/" className="flex items-center gap-2 text-lg font-bold text-text-main">
                <Logo className="w-6 h-6 text-primary-500" />
                <span>ResumeForge</span>
              </Link>
              <p className="text-text-muted text-sm">AI-powered resume building and career tools.</p>
            </div>
            <nav className="flex gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-text-muted hover:text-text-main transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
          <div className="mt-8 pt-6 border-t border-dark-border/40 text-center">
            <p className="text-text-muted text-xs">© {new Date().getFullYear()} ResumeForge. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
