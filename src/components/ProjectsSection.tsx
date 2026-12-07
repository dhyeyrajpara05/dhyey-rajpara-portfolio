import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, Shield, X } from 'lucide-react';
import { useState } from 'react';
import { projects, type Project } from '../data/portfolio';

const PREVIEW_BG = [
  'bg-pastel-green',
  'bg-pastel-blue',
  'bg-pastel-pink',
  'bg-pastel-beige',
];

/**
 * Editorial Selected Work showcase with an infinite right-to-left marquee,
 * pause-on-hover, full unwrapped descriptions, and detail modal.
 */
export function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [paused, setPaused] = useState(false);

  const marqueeItems = [...projects, ...projects];

  return (
    <section id="work" className="overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sec-emerald">
              02 // GITHUB ARCHIVE &amp; SECURITY BUILDS
            </p>
            <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight text-charcoal sm:text-5xl">
              Selected <span className="italic">Work</span>
            </h2>
          </div>

          <p className="font-mono text-xs text-muted">
            Hover to pause · Click any card to inspect
          </p>
        </div>
      </div>

      {/* Infinite Right-to-Left Marquee Track */}
      <div
        className="relative mt-12 w-full overflow-hidden py-4"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          style={{
            animation: 'marqueeRTL 42s linear infinite',
            animationPlayState: paused ? 'paused' : 'running',
            width: 'max-content',
          }}
          className="flex gap-6 px-4"
        >
          {marqueeItems.map((project, idx) => {
            const bgClass = PREVIEW_BG[idx % PREVIEW_BG.length];
            return (
              <article
                key={`${project.id}-${idx}`}
                data-cursor="interactive"
                onClick={() => setSelected(project)}
                className="editorial-card group flex w-[340px] shrink-0 cursor-pointer flex-col justify-between p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-editorial sm:w-[410px] sm:p-6"
              >
                <div>
                  {/* Pastel Visual Preview Frame */}
                  <div className={`relative overflow-hidden rounded-2xl ${bgClass} p-5 sm:p-6`}>
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                      <div className="rounded-xl border border-charcoal/10 bg-ivory/95 p-4 shadow-card">
                        <div className="flex items-center justify-between border-b border-charcoal/10 pb-2.5">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-charcoal/25" />
                            <span className="h-2 w-2 rounded-full bg-charcoal/20" />
                            <span className="h-2 w-2 rounded-full bg-charcoal/15" />
                          </div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-sec-emerald">
                            {project.kind}
                          </span>
                        </div>

                        <div className="mt-3">
                          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                            Build {project.number}
                          </p>
                          <p className="mt-0.5 font-serif text-2xl font-medium text-charcoal">
                            {project.title}
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {project.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-charcoal/10 bg-sand/80 px-2.5 py-0.5 font-mono text-[10px] text-charcoal/80"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Full Unclipped Description & Metadata */}
                  <div className="mt-5 px-1">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        {project.category}
                      </span>
                      <div className="flex items-center gap-2">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${project.title} GitHub`}
                          className="grid h-8 w-8 place-items-center rounded-full border border-charcoal/15 text-charcoal transition hover:bg-charcoal hover:text-ivory"
                        >
                          <Github className="h-3.5 w-3.5" />
                        </a>
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`${project.title} Live Site`}
                            className="grid h-8 w-8 place-items-center rounded-full border border-sec-emerald/30 bg-pastel-green text-sec-emerald transition hover:bg-sec-emerald hover:text-ivory"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    <h3 className="mt-2 font-serif text-2xl font-semibold text-charcoal transition-colors group-hover:text-sec-emerald">
                      {project.title}
                    </h3>

                    <p className="mt-2 whitespace-normal break-words text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-2 rounded-xl bg-pastel-green/45 px-3 py-2 font-mono text-[11px] leading-relaxed text-sec-emerald">
                  <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span className="whitespace-normal break-words">{project.security}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Marquee Keyframes */}
      <style>{`
        @keyframes marqueeRTL {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
      `}</style>

      {/* Editorial Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-charcoal/35 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="editorial-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-charcoal/15 text-charcoal transition hover:bg-charcoal hover:text-ivory"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-[11px] uppercase tracking-widest text-sec-emerald">
                {selected.number} · {selected.category}
              </p>
              <h3 className="mt-1 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                {selected.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {selected.description}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-pastel-beige/70 p-4">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-charcoal">
                    Challenge
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-charcoal/80">
                    {selected.problem}
                  </p>
                </div>
                <div className="rounded-2xl bg-pastel-green/75 p-4">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-sec-emerald">
                    Secure Architecture
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-charcoal/80">
                    {selected.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Highlights
                </p>
                <ul className="mt-2.5 space-y-1.5 text-sm text-charcoal/85">
                  {selected.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sec-emerald" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-charcoal/10 pt-5">
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-editorial-outline"
                >
                  <Github className="h-4 w-4" />
                  View on GitHub
                </a>
                {selected.demo && (
                  <a
                    href={selected.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-editorial"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Live Site
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
