import { Link } from 'react-router-dom';
import {
  ArrowRight,
  FileText,
  BarChart3,
  PenTool,
  Sparkles,
} from 'lucide-react';
import {
  motion,
  useReducedMotion,
  type Variants,
} from 'framer-motion';

/* ─────────────────────────────────────────────
   Animation variants
───────────────────────────────────────────── */

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

/* ─────────────────────────────────────────────
   Floating resume preview card
───────────────────────────────────────────── */

const ResumeVisual = () => (
  <div className="relative">
    {/* Decorative blurred cards behind */}
    <div className="absolute -top-6 -left-8 w-52 h-64 bg-primary-500/5 dark:bg-primary-400/5 rounded-2xl rotate-[-6deg] blur-sm" />

    <div className="absolute -bottom-4 -right-6 w-48 h-56 bg-accent/5 rounded-2xl rotate-[4deg] blur-sm" />

    {/* Main resume card */}
    <div className="relative bg-white dark:bg-[#151e32] border border-slate-200 dark:border-[#243049] rounded-xl shadow-2xl shadow-primary-500/5 dark:shadow-primary-500/10 p-6 w-[280px] sm:w-[300px] animate-float">

      {/* Header */}
      <div className="border-b border-slate-200 dark:border-[#243049] pb-3 mb-3">
        <div className="h-3.5 w-28 bg-slate-800 dark:bg-slate-200 rounded-sm mb-1.5" />

        <div className="text-[9px] text-slate-500 dark:text-slate-400 font-medium tracking-wide">
          Software Engineer
        </div>

        <div className="flex gap-1.5 mt-2">
          <span className="text-[7px] text-slate-400 dark:text-slate-500">
            email@example.com
          </span>

          <span className="text-[7px] text-slate-300 dark:text-slate-600">
            |
          </span>

          <span className="text-[7px] text-slate-400 dark:text-slate-500">
            linkedin.com/in/name
          </span>
        </div>
      </div>

      {/* Summary */}
      <div className="mb-3">
        <div className="text-[8px] font-bold uppercase text-slate-700 dark:text-slate-300 mb-1.5 tracking-wider">
          Summary
        </div>

        <div className="space-y-1">
          <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full" />
          <div className="h-1.5 w-11/12 bg-slate-200 dark:bg-slate-700 rounded-full" />
          <div className="h-1.5 w-3/4 bg-slate-200 dark:bg-slate-700 rounded-full" />
        </div>
      </div>

      {/* Experience */}
      <div className="mb-3">
        <div className="text-[8px] font-bold uppercase text-slate-700 dark:text-slate-300 mb-1.5 tracking-wider">
          Experience
        </div>

        <div className="space-y-2">
          {[1, 2].map((i) => (
            <div key={i}>
              <div className="flex justify-between items-center mb-0.5">
                <div className="h-1.5 w-20 bg-slate-300 dark:bg-slate-600 rounded-full" />

                <div className="h-1 w-12 bg-slate-200 dark:bg-slate-700 rounded-full" />
              </div>

              <div className="space-y-0.5">
                <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full" />
                <div className="h-1 w-5/6 bg-slate-100 dark:bg-slate-800 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div>
        <div className="text-[8px] font-bold uppercase text-slate-700 dark:text-slate-300 mb-1.5 tracking-wider">
          Skills
        </div>

        <div className="flex flex-wrap gap-1">
          {['React', 'TypeScript', 'Node.js', 'Python', 'AWS'].map(
            (skill) => (
              <span
                key={skill}
                className="text-[7px] px-1.5 py-0.5 rounded bg-primary-500/10 text-primary-600 dark:text-primary-400 font-medium"
              >
                {skill}
              </span>
            )
          )}
        </div>
      </div>

      {/* Accent line */}
      <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />
    </div>
  </div>
);

/* ─────────────────────────────────────────────
   Steps
───────────────────────────────────────────── */

const steps = [
  {
    num: '01',
    title: 'Add your information',
    desc: 'Paste your existing resume, LinkedIn text, or raw notes.',
  },
  {
    num: '02',
    title: 'AI structures it',
    desc: 'Our AI extracts and organizes your experience into a clean format.',
  },
  {
    num: '03',
    title: 'Check your ATS score',
    desc: 'Analyze keyword coverage and get actionable improvement suggestions.',
  },
  {
    num: '04',
    title: 'Export professional resume',
    desc: 'Download your polished, ATS-friendly resume as a PDF.',
  },
];

/* ─────────────────────────────────────────────
   Features
───────────────────────────────────────────── */

const features = [
  {
    icon: FileText,
    title: 'AI Resume Builder',
    desc: 'Create and structure a professional resume from raw text, notes, or your existing resume.',
  },
  {
    icon: BarChart3,
    title: 'ATS Score Analysis',
    desc: 'Check how well your resume matches job requirements and get actionable fixes.',
  },
  {
    icon: PenTool,
    title: 'AI Cover Letter',
    desc: 'Generate a tailored, job-specific cover letter based on your resume.',
  },
];

/* ─────────────────────────────────────────────
   Landing Page
───────────────────────────────────────────── */

export const LandingPage = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="overflow-hidden">

      {/* ═══════════════════════════════════════
          HERO
      ═══════════════════════════════════════ */}

      <section className="relative min-h-[calc(100vh-4rem)] flex items-center">

        {/* Background blobs */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-primary-500/[0.06] dark:bg-primary-400/[0.04] blur-3xl animate-blob" />

          <div className="absolute bottom-[-15%] right-[-10%] w-[600px] h-[600px] rounded-full bg-accent/[0.05] dark:bg-accent/[0.03] blur-3xl animate-blob-delay-2" />

          <div className="absolute top-[40%] left-[50%] w-[400px] h-[400px] rounded-full bg-primary-300/[0.04] dark:bg-primary-600/[0.03] blur-3xl animate-blob-delay-4" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full py-16 md:py-24 lg:py-28">

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left: Copy */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="text-center lg:text-left"
            >

              {/* Badge */}
              <motion.div
                variants={fadeUp}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary-500/20 bg-primary-500/5 text-primary-600 dark:text-primary-400 text-xs font-medium mb-6 backdrop-blur-sm"
              >
                <Sparkles size={12} />
                AI-Powered Resume Builder
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={fadeUp}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-text-main leading-[1.1] mb-6"
              >
                Build a resume that{' '}

                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-400">
                  gets noticed.
                </span>
              </motion.h1>

              {/* Description */}
              <motion.p
                variants={fadeUp}
                className="text-lg text-text-muted max-w-lg mx-auto lg:mx-0 leading-relaxed mb-8"
              >
                Create, improve, and analyze your resume with AI-powered tools designed for modern job applications.
              </motion.p>

              {/* CTAs */}
              <motion.div
                variants={fadeUp}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
              >
                <Link
                  to="/builder"
                  className="group flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-7 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 shadow-lg shadow-primary-600/20 hover:shadow-primary-600/30 hover:-translate-y-0.5 w-full sm:w-auto"
                >
                  Build My Resume

                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>

                <Link
                  to="/ats"
                  className="flex items-center justify-center gap-2 bg-dark-card border border-dark-border hover:border-primary-500/40 text-text-main px-7 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 w-full sm:w-auto"
                >
                  Check ATS Score
                </Link>
              </motion.div>
            </motion.div>

            {/* Right: Resume visual */}
            <motion.div
              initial={
                shouldReduceMotion
                  ? {}
                  : {
                    opacity: 0,
                    scale: 0.92,
                  }
              }
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                    opacity: 1,
                    scale: 1,
                  }
              }
              transition={{
                duration: 0.7,
                delay: 0.4,
                ease: 'easeOut',
              }}
              className="hidden lg:flex justify-center"
            >
              <ResumeVisual />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FEATURES
      ═══════════════════════════════════════ */}

      <section id="features" className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              margin: '-80px',
            }}
            className="text-center mb-14"
          >
            <motion.p
              variants={fadeUp}
              className="text-primary-500 text-sm font-semibold tracking-wide uppercase mb-3"
            >
              Features
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl font-bold text-text-main mb-4"
            >
              Everything you need to land the interview
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-text-muted max-w-xl mx-auto"
            >
              Powerful AI tools that help you create, optimize, and analyze your resume — all in one place.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">

            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={
                  shouldReduceMotion
                    ? {}
                    : {
                      opacity: 0,
                      y: 24,
                    }
                }
                whileInView={
                  shouldReduceMotion
                    ? {}
                    : {
                      opacity: 1,
                      y: 0,
                    }
                }
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.5,
                }}
                className="group bg-dark-card border border-dark-border p-7 rounded-2xl text-left space-y-4 hover:border-primary-500/30 hover:shadow-lg hover:shadow-primary-500/5 hover:-translate-y-1 transition-all duration-300"
              >

                <div className="w-11 h-11 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-500">
                  <feature.icon size={22} />
                </div>

                <h3 className="text-lg font-semibold text-text-main">
                  {feature.title}
                </h3>

                <p className="text-text-muted text-sm leading-relaxed">
                  {feature.desc}
                </p>

              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          HOW IT WORKS
      ═══════════════════════════════════════ */}

      <section className="py-20 md:py-28 bg-dark-card/50 border-y border-dark-border/40">

        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              margin: '-80px',
            }}
            className="text-center mb-14"
          >

            <motion.p
              variants={fadeUp}
              className="text-primary-500 text-sm font-semibold tracking-wide uppercase mb-3"
            >
              How it works
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl font-bold text-text-main mb-4"
            >
              From notes to polished resume in minutes
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-text-muted max-w-xl mx-auto"
            >
              Four simple steps to create an ATS-friendly, professional resume.
            </motion.p>

          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={
                  shouldReduceMotion
                    ? {}
                    : {
                      opacity: 0,
                      y: 20,
                    }
                }
                whileInView={
                  shouldReduceMotion
                    ? {}
                    : {
                      opacity: 1,
                      y: 0,
                    }
                }
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.5,
                }}
                className="relative bg-dark-card border border-dark-border rounded-2xl p-6 hover:border-primary-500/30 hover:-translate-y-1 transition-all duration-300"
              >

                <div className="text-4xl font-black text-primary-500/15 dark:text-primary-400/10 mb-3 leading-none">
                  {step.num}
                </div>

                <h3 className="text-base font-semibold text-text-main mb-2">
                  {step.title}
                </h3>

                <p className="text-text-muted text-sm leading-relaxed">
                  {step.desc}
                </p>

                {/* Connector line for desktop */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-dark-border" />
                )}

              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          RESUME PREVIEW
      ═══════════════════════════════════════ */}

      <section className="py-20 md:py-28 lg:hidden">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center">

          <motion.div
            initial={
              shouldReduceMotion
                ? {}
                : {
                  opacity: 0,
                  scale: 0.95,
                }
            }
            whileInView={
              shouldReduceMotion
                ? {}
                : {
                  opacity: 1,
                  scale: 1,
                }
            }
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            <ResumeVisual />
          </motion.div>

          <p className="mt-8 text-text-muted text-sm text-center max-w-md">
            Professional resume output — structured by AI, tailored to each job application.
          </p>

        </div>
      </section>

      {/* ═══════════════════════════════════════
          BOTTOM CTA
      ═══════════════════════════════════════ */}

      <section className="py-20 md:py-28">

        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              margin: '-60px',
            }}
          >

            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl font-bold text-text-main mb-4"
            >
              Ready to build your next resume?
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-text-muted text-lg mb-8 max-w-md mx-auto"
            >
              Create a professional, ATS-friendly resume with AI.
            </motion.p>

            <motion.div variants={fadeUp}>

              <Link
                to="/builder"
                className="group inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-semibold text-sm transition-all duration-200 shadow-lg shadow-primary-600/20 hover:shadow-primary-600/30 hover:-translate-y-0.5"
              >
                Start Building

                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>

            </motion.div>

          </motion.div>

        </div>
      </section>

    </div>
  );
};