import { motion } from 'framer-motion';
import { Code2, Cpu, GraduationCap, Layers } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const ICONS = [GraduationCap, Code2, Cpu, Layers];

export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering full-stack products with precision & curiosity"
          description="Grounded in Computer Science fundamentals, hands-on industry delivery, and practical exploration of AI workflows."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-6"
          >
            <h3 className="font-display text-xl font-semibold text-white">
              Background &amp; Engineering Approach
            </h3>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              <p>{PROFILE.summary}</p>
              <p>
                Across roles at <span className="font-medium text-white">Finverse Ltd</span>,{' '}
                <span className="font-medium text-white">SmartED Innovations</span>, and{' '}
                <span className="font-medium text-white">Grasim Industries</span>, I have
                shipped React.js interfaces, designed MongoDB and PostgreSQL schemas, and
                collaborated through disciplined GitHub feature-branch workflows.
              </p>
              <p>
                Alongside software engineering, working as an{' '}
                <span className="font-medium text-white">
                  AI Data Annotator (Team Leader &amp; QC)
                </span>{' '}
                at SunITES Consulting Pvt Ltd using Claude deepened my interest in AI
                evaluation, LLMs, and Generative AI systems.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
              {['Problem Solving', 'Clean MVC Architecture', 'RESTful Security', 'Continuous Learning'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Right Column: Highlights Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="glass-panel glass-panel-hover rounded-2xl p-5"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-display text-base font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
