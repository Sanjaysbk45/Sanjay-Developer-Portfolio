import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Industry experience & leadership timeline"
          description="Building production web applications, leading AI quality workflows, and collaborating across agile engineering teams."
        />

        <div className="relative ml-3 border-l border-slate-800 pl-7 sm:ml-6 sm:pl-10">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={`${exp.company}-${exp.duration}`}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="relative mb-10 last:mb-0"
            >
              {/* Timeline node */}
              <span className="absolute -left-[37px] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-cyan-400/50 bg-[#050811] shadow-[0_0_16px_rgba(34,211,238,0.4)] sm:-left-[49px]">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
              </span>

              <div className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl font-bold text-white">
                        {exp.role}
                      </h3>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-cyan-300">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Briefcase className="h-4 w-4 text-blue-400" />
                        {exp.company}
                      </span>
                      {exp.location && (
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </span>
                      )}
                    </div>
                  </div>

                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                    {exp.duration}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-300">
                  {exp.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-blue-400/20 bg-blue-500/10 px-2.5 py-1 font-mono text-xs text-blue-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
