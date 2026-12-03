import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Linkedin, Users } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function LinkedInSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.linkedinUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be blocked in insecure contexts
    }
  };

  return (
    <section id="linkedin" className="relative py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="glass-panel relative overflow-hidden rounded-3xl p-8 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"
          />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-300">
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn Network
              </div>

              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Let&apos;s connect &amp; build impactful software together
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Open to Software Developer, Full Stack Developer (MERN / PostgreSQL), and AI
                Engineering opportunities in <span className="font-medium text-white">{PROFILE.preferredLocations}</span>.
                Connect with me on LinkedIn to discuss engineering roles, full-stack collaborations, or AI projects.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0A66C2] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-[#0958a8]"
              >
                <Users className="h-4 w-4" />
                Connect with Me
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-blue-400/40 hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-blue-400" />
                LinkedIn Profile
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/70 px-3.5 py-3 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
                aria-label="Copy LinkedIn URL"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy URL
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
