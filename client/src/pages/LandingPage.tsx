import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Target, Sparkles } from 'lucide-react';

export const LandingPage = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 space-y-16 text-center">
      <div className="space-y-6 max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
          Craft the perfect resume with{' '}
          <span className="bg-gradient-to-r from-primary-400 to-accent text-transparent bg-clip-text">
            Gemini AI
          </span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          ResumeForge uses advanced AI to extract, enhance, and tailor your resume for any job description. Get past the ATS and land your dream job.
        </p>
        <div className="pt-4 flex items-center justify-center gap-4">
          <Link to="/builder" className="flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white px-8 py-3 rounded-xl font-medium transition-all shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40">
            Build Resume <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 w-full max-w-5xl">
        {[
          { icon: FileText, title: 'Smart Extraction', desc: 'Paste your messy notes, we build a structured resume.' },
          { icon: Sparkles, title: 'AI Enhancement', desc: 'Rewrite weak bullets into high-impact achievements.' },
          { icon: Target, title: 'Job Tailoring', desc: 'Instantly align your skills with any job description.' }
        ].map((feature, i) => (
          <div key={i} className="glass-panel p-6 rounded-2xl text-left space-y-4 hover:-translate-y-1 transition-transform">
            <div className="w-12 h-12 rounded-lg bg-dark-bg border border-dark-border flex items-center justify-center text-primary-400">
              <feature.icon size={24} />
            </div>
            <h3 className="text-xl font-semibold text-slate-200">{feature.title}</h3>
            <p className="text-slate-400">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
