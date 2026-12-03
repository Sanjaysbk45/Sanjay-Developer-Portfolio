import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  tools: Wrench,
  ai: BrainCircuit,
};

const CATEGORY_ACCENTS: Record<string, string> = {
  languages: 'from-blue-500/20 to-cyan-500/15 border-blue-400/25 text-blue-300',
  frontend: 'from-cyan-500/20 to-teal-500/15 border-cyan-400/25 text-cyan-300',
  backend: 'from-violet-500/20 to-blue-500/15 border-violet-400/25 text-violet-300',
  databases: 'from-emerald-500/20 to-cyan-500/15 border-emerald-400/25 text-emerald-300',
  tools: 'from-sky-500/20 to-indigo-500/15 border-sky-400/25 text-sky-300',
  ai: 'from-fuchsia-500/20 to-violet-500/15 border-fuchsia-400/25 text-fuchsia-300',
};

export function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Verified stack across frontend, backend & AI workflows"
          description="Technologies and tools applied across production applications, full-stack systems, and AI quality workflows."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            const accent =
              CATEGORY_ACCENTS[category.id] ||
              'from-blue-500/20 to-cyan-500/15 border-blue-400/25 text-blue-300';

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-panel glass-panel-hover flex flex-col rounded-2xl p-6"
              >
                <div className="mb-5 flex items-start gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-400">{category.subtitle}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/35 hover:text-cyan-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
