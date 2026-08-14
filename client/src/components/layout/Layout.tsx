import { Link, Outlet, useLocation } from 'react-router-dom';
import { FileText, Wand2, Target, BarChart, PenTool } from 'lucide-react';

export const Layout = () => {
  const location = useLocation();

  const navLinks = [
    { name: 'Builder', path: '/builder', icon: FileText },
    { name: 'Tailor', path: '/tailor', icon: Target },
    { name: 'ATS Score', path: '/ats', icon: BarChart },
    { name: 'Cover Letter', path: '/cover-letter', icon: PenTool },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 glass-panel border-x-0 border-t-0 rounded-none bg-dark-card/80">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 text-xl font-bold">
            <div className="p-1.5 rounded bg-primary-500/20 text-primary-400">
              <Wand2 size={20} />
            </div>
            <span className="bg-gradient-to-r from-primary-400 to-accent text-transparent bg-clip-text">
              ResumeForge
            </span>
          </Link>

          <nav className="hidden md:flex space-x-1">
            {navLinks.map((link) => {
              const isActive = location.pathname.startsWith(link.path);
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive 
                      ? 'bg-primary-500/10 text-primary-400' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                >
                  <Icon size={16} />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        <Outlet />
      </main>

      <footer className="border-t border-dark-border py-8 text-center text-slate-500 text-sm">
        <p>© 2026 ResumeForge. Powered by Gemini AI.</p>
      </footer>
    </div>
  );
};
