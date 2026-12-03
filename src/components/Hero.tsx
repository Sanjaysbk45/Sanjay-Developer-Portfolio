import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.animatedRoles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-20 sm:pt-28"
    >
      {/* Ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-600/20 via-cyan-500/15 to-violet-600/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_80%)]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Availability Badge */}
            <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{PROFILE.availability}</span>
              <span className="text-emerald-400/50">•</span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <MapPin className="h-3 w-3 text-cyan-400" />
                {PROFILE.preferredLocations}
              </span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{' '}
              <span className="text-gradient-accent">{PROFILE.firstName}</span>
            </h1>

            <p className="mt-4 font-mono text-sm font-medium tracking-wide text-slate-300 sm:text-base">
              {PROFILE.headline}
            </p>

            {/* Animated Role Transition */}
            <div className="mt-3 flex h-8 items-center gap-2 text-sm text-cyan-300 sm:text-base">
              <Terminal className="h-4 w-4 shrink-0 text-blue-400" />
              <span className="text-slate-400">Currently focused on</span>
              <div className="relative h-6 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.animatedRoles[roleIndex]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.32, ease: 'easeOut' }}
                    className="inline-block font-semibold text-cyan-300"
                  >
                    {PROFILE.animatedRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROFILE.intro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-cyan-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:brightness-110"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Sanjay_M_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-cyan-400/45 hover:bg-white/10"
              >
                <Download className="h-4 w-4 text-cyan-400" />
                Download Resume
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-white/25 hover:text-white"
              >
                <Github className="h-4 w-4 text-slate-300" />
                GitHub
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-blue-400/40 hover:text-blue-200"
              >
                <Linkedin className="h-4 w-4 text-blue-400" />
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Right Column: Profile Card & Snapshot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-panel bg-studio-texture relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-cyan-500/15 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-violet-500/15 blur-3xl"
              />

              {/* Profile Portrait with Natural Studio Framing */}
              <div className="relative flex flex-col items-center text-center">
                <div className="relative mb-5">
                  <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-blue-500/35 via-cyan-400/25 to-violet-500/35 blur-md" />
                  <div className="relative h-44 w-40 overflow-hidden rounded-2xl border border-white/20 bg-slate-900 shadow-2xl ring-1 ring-cyan-400/25 sm:h-48 sm:w-44">
                    {!imgError ? (
                      <>
                        <img
                          src={PROFILE.avatarUrl}
                          alt="Sanjay M — Profile Portrait"
                          onError={() => setImgError(true)}
                          className="h-full w-full object-cover object-top"
                        />
                        {/* Subtle studio edge vignette & bottom fade — zero alteration to face */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_22px_rgba(5,8,17,0.42)]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#050811]/55 to-transparent"
                        />
                      </>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950">
                        <span className="font-display text-3xl font-bold text-gradient-accent">
                          SM
                        </span>
                        <span className="mt-1 font-mono text-[10px] uppercase tracking-widest text-slate-400">
                          Profile Photo
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <h2 className="font-display text-xl font-bold text-white">
                  {PROFILE.fullName}
                </h2>
                <p className="mt-1 text-sm text-cyan-300">
                  B.Tech Computer Science &amp; Engineering
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  {PROFILE.location}
                </p>
              </div>

              {/* Verified Quick Facts */}
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-6">
                <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Core Stack
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white">
                    MERN &amp; PostgreSQL
                  </div>
                </div>
                <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    B.Tech CGPA
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white">
                    7.63 (2022–2026)
                  </div>
                </div>
                <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Experience
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white">
                    4 Industry Roles
                  </div>
                </div>
                <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    AI Focus
                  </div>
                  <div className="mt-1 flex items-center gap-1 text-sm font-semibold text-cyan-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    GenAI &amp; ML
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
