import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Target, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const LandingPage = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 space-y-20 text-center overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="space-y-8 max-w-4xl"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-text-main leading-tight">
          Craft the perfect resume <br className="hidden md:block" />
          <span className="text-primary-600 dark:text-primary-400">
            with AI
          </span>
        </h1>
        <p className="text-xl text-text-muted max-w-2xl mx-auto leading-relaxed">
          Build, optimize, and tailor your resume with AI-powered tools designed to help you stand out. Get past the ATS and land your dream job.
        </p>
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/builder" className="flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 hover:-translate-y-0.5 w-full sm:w-auto">
            Build Resume <ArrowRight size={18} />
          </Link>
          <a href="#features" className="flex items-center justify-center gap-2 bg-dark-card border border-dark-border hover:border-primary-500/50 text-text-main px-8 py-4 rounded-xl font-semibold transition-all w-full sm:w-auto">
            Explore Features
          </a>
        </div>
      </motion.div>

      <motion.div 
        id="features" 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, staggerChildren: 0.2 }}
        className="grid md:grid-cols-3 gap-8 w-full max-w-6xl pt-10"
      >
        {[
          { icon: FileText, title: 'Smart Extraction', desc: 'Paste your messy notes, we build a structured resume instantly.' },
          { icon: Sparkles, title: 'AI Enhancement', desc: 'Rewrite weak bullets into high-impact, quantified achievements.' },
          { icon: Target, title: 'Job Tailoring', desc: 'Instantly align your skills and experience with any job description.' }
        ].map((feature, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="bg-dark-card border border-dark-border p-8 rounded-2xl text-left space-y-5 hover:border-primary-500/30 transition-colors shadow-sm"
          >
            <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-600 dark:text-primary-400">
              <feature.icon size={24} />
            </div>
            <h3 className="text-xl font-semibold text-text-main">{feature.title}</h3>
            <p className="text-text-muted leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
