import { Link, Outlet, useLocation } from 'react-router-dom';
import { FileText, Target, BarChart, PenTool, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeProvider';
import { Logo } from '../ui/Logo';
import { motion, AnimatePresence } from 'framer-motion';

export const Layout = () => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { name: 'Builder', path: '/builder', icon: FileText },
    { name: 'Tailor', path: '/tailor', icon: Target },
    { name: 'ATS Score', path: '/ats', icon: BarChart },
    { name: 'Cover Letter', path: '/cover-letter', icon: PenTool },
  ];

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-200">
      <header className="sticky top-0 z-50 bg-dark-card/90 backdrop-blur-md border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 text-xl font-bold text-text-main hover:text-primary-500 transition-colors">
            <Logo className="w-7 h-7 text-primary-600 dark:text-primary-400" />
            <span className="tracking-tight">ResumeForge</span>
          </Link>

          <div className="flex items-center space-x-4">
            <nav className="hidden md:flex space-x-1">
              {navLinks.map((link) => {
                const isActive = location.pathname.startsWith(link.path);
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center space-x-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                      isActive 
                        ? 'bg-primary-500/10 text-primary-600 dark:text-primary-400' 
                        : 'text-text-muted hover:text-text-main hover:bg-dark-border/50'
                    }`}
                  >
                    <Icon size={16} />
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="h-6 w-px bg-dark-border mx-2 hidden md:block"></div>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-md text-text-muted hover:text-text-main hover:bg-dark-border/50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-dark-border bg-dark-bg py-8 text-center text-text-muted text-sm">
        <p>© {new Date().getFullYear()} ResumeForge. AI-powered resume builder.</p>
      </footer>
    </div>
  );
};
