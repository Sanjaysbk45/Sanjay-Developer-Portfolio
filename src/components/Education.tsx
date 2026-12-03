import { motion } from 'framer-motion';
import { Award, BookOpen, Calendar, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section id="education" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education & Certifications"
          title="Academic foundation & continuous learning"
          description="Undergraduate Computer Science Engineering training complemented by cloud, analytics, and full-stack certifications."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Education Card(s) */}
          <div className="space-y-6 lg:col-span-7">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-cyan-500/10 blur-2xl"
                />

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-blue-500/20 to-cyan-500/15 text-cyan-300">
                    <GraduationCap className="h-6 w-6" />
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                    {edu.duration}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-white sm:text-2xl">
                  {edu.degree}
                </h3>
                <p className="mt-1 flex items-center gap-2 text-sm font-medium text-cyan-300">
                  <BookOpen className="h-4 w-4 text-blue-400" />
                  Specialization: {edu.specialization}
                </p>
                <p className="mt-3 text-base text-slate-300">{edu.institution}</p>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                      CGPA
                    </span>
                    <span className="ml-2 font-display text-base font-bold text-white">
                      {edu.cgpa}
                    </span>
                  </div>
                  <span className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs text-slate-300">
                    Graduation: 2026
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="mb-5 flex items-center gap-2.5">
              <Award className="h-5 w-5 text-violet-400" />
              <h3 className="font-display text-lg font-semibold text-white">
                Verified Certifications
              </h3>
            </div>

            <div className="space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 transition hover:border-violet-400/30"
                >
                  <div>
                    <div className="text-sm font-medium text-white">{cert.title}</div>
                    <div className="mt-0.5 text-xs text-slate-400">{cert.issuer}</div>
                  </div>
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-violet-400/80" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
