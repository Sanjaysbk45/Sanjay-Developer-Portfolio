import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Image as ImageIcon,
  Maximize2,
  X,
} from 'lucide-react';
import { FEATURED_PROJECTS, ProjectItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface LightboxData {
  src: string;
  caption: string;
  projectName: string;
}

function FeaturedProjectCard({
  project,
  index,
  onOpenLightbox,
}: {
  project: ProjectItem;
  index: number;
  onOpenLightbox: (data: LightboxData) => void;
}) {
  const [activeShot, setActiveShot] = useState(0);
  const [imgFailed, setImgFailed] = useState<Record<number, boolean>>({});
  const screenshots = project.screenshots ?? [];
  const currentShot = screenshots[activeShot];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="glass-panel glass-panel-hover group overflow-hidden rounded-3xl"
    >
      <div className="grid lg:grid-cols-12">
        {/* Preview Visual */}
        <div className="bg-studio-texture relative flex flex-col justify-between border-b border-white/10 bg-slate-950/70 p-4 sm:p-6 lg:col-span-6 lg:border-b-0 lg:border-r">
          <button
            type="button"
            onClick={() =>
              currentShot &&
              !imgFailed[activeShot] &&
              onOpenLightbox({
                src: currentShot.src,
                caption: currentShot.caption,
                projectName: project.name,
              })
            }
            disabled={!currentShot || imgFailed[activeShot]}
            className="group/img relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900 text-left focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
            aria-label={
              currentShot
                ? `Enlarge screenshot: ${currentShot.caption}`
                : `${project.name} preview`
            }
          >
            {currentShot && !imgFailed[activeShot] ? (
              <img
                src={currentShot.src}
                alt={`${project.name} — ${currentShot.caption}`}
                onError={() =>
                  setImgFailed((prev) => ({ ...prev, [activeShot]: true }))
                }
                className="h-full w-full object-cover object-top transition duration-500 group-hover/img:scale-[1.02]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0a1122] to-slate-950 p-6 text-center">
                <ImageIcon className="mb-2 h-8 w-8 text-cyan-400/70" />
                <p className="font-display text-base font-semibold text-white">
                  {project.name}
                </p>
                <p className="mt-1 text-xs text-slate-400">{project.tagline}</p>
              </div>
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/75 via-transparent to-transparent" />
            {currentShot && !imgFailed[activeShot] && (
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="rounded-lg border border-white/15 bg-slate-950/85 px-2.5 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-md">
                  {currentShot.caption}
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-slate-950/85 px-2.5 py-1 font-mono text-[11px] text-cyan-300 opacity-0 backdrop-blur-md transition group-hover/img:opacity-100">
                  <Maximize2 className="h-3 w-3" />
                  Inspect
                </span>
              </div>
            )}
          </button>

          {screenshots.length > 1 && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {screenshots.map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setActiveShot(idx)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                    activeShot === idx
                      ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                      : 'border-white/10 bg-white/5 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  View {idx + 1}: {shot.caption.split(' ')[0]}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] font-medium text-cyan-300">
                {project.category}
              </span>
              <span className="font-mono text-xs text-slate-400">
                Flagship Project
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
              {project.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-blue-300">
              {project.tagline}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.description}
            </p>

            <ul className="mt-5 space-y-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-white/10 pt-5">
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-slate-900/90 px-2.5 py-1 font-mono text-xs text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-cyan-400/45 hover:bg-cyan-400/10"
                >
                  <Github className="h-4 w-4 text-cyan-300" />
                  Source Code
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [lightbox, setLightbox] = useState<LightboxData | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Flagship full-stack systems built for production scale"
          description="High-impact builds showcasing PostgreSQL multi-tenancy, real-time Socket.io messaging, Stripe billing, and secure RESTful MVC architecture."
        />

        <div className="space-y-8">
          {FEATURED_PROJECTS.map((project, idx) => (
            <FeaturedProjectCard
              key={project.id}
              project={project}
              index={idx}
              onOpenLightbox={setLightbox}
            />
          ))}
        </div>
      </div>

      {/* Screenshot Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${lightbox.projectName} screenshot preview`}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-5xl overflow-hidden rounded-2xl p-3 sm:p-4"
            >
              <div className="mb-3 flex items-center justify-between gap-4 px-1">
                <div>
                  <span className="font-display text-sm font-bold text-white sm:text-base">
                    {lightbox.projectName}
                  </span>
                  <span className="ml-2 font-mono text-xs text-slate-400">
                    — {lightbox.caption}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="rounded-lg border border-white/15 bg-white/5 p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                  aria-label="Close screenshot preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <img
                src={lightbox.src}
                alt={`${lightbox.projectName} — ${lightbox.caption}`}
                className="max-h-[78vh] w-full rounded-xl border border-white/10 object-contain bg-slate-950"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
