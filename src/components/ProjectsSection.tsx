import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, Shield, X } from 'lucide-react';
import { useState } from 'react';
import { projects, type Project } from '../data/portfolio';

const CATEGORIES = ['ALL', 'SECURITY', 'FULL STACK', 'DEVSECOPS', 'TOOLS'] as const;
type Category = (typeof CATEGORIES)[number];

/**
 * Filterable cybersecurity-themed project showcase with interactive detail modal.
 */
export function ProjectsSection() {
  const [filter, setFilter] = useState<Category>('ALL');
  const [selected, setSelected] = useState<Project | null>(null);

  const visible =
    filter === 'ALL' ? projects : projects.filter((p) => p.kind === filter);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyber-300">
              04 // DEPLOYED_SYSTEMS
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              GitHub repositories &amp; security builds.
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Production CTF platforms, DevSecOps pipelines, security awareness portals, and open-source tools directly from my GitHub.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-md px-3.5 py-2 font-mono text-[11px] font-medium transition-colors ${
                    active
                      ? 'text-void'
                      : 'border border-cyber-500/25 bg-panel/75 text-slate-300 hover:border-neon-cyan/50 hover:text-neon-cyan'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      className="absolute inset-0 -z-10 rounded-md bg-gradient-to-r from-cyber-400 to-neon-cyan shadow-cyber-sm"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                data-cursor="interactive"
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.3,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                onClick={() => setSelected(project)}
                className="cyber-panel-hover group flex cursor-pointer flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-cyber-300">
                      [{project.number}] // {project.category}
                    </span>
                    <span className="rounded border border-cyber-500/30 bg-cyber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyber-300">
                      {project.kind}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-neon-cyan">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <div className="mt-4 flex items-start gap-2 rounded-lg border border-cyber-500/20 bg-void/65 px-3 py-2 text-xs text-cyber-200">
                    <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyber-400" />
                    <span>{project.security}</span>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-slate-700/80 bg-void/80 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${project.title} GitHub`}
                      className="grid h-8 w-8 place-items-center rounded border border-slate-700 bg-void/80 text-slate-300 transition hover:border-cyber-400 hover:text-cyber-300"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`${project.title} Live Demo`}
                        className="grid h-8 w-8 place-items-center rounded border border-neon-cyan/50 bg-neon-cyan/15 text-neon-cyan transition hover:bg-neon-cyan hover:text-void"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="cyber-panel relative max-h-[88vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded border border-slate-700 bg-void/90 text-slate-300 transition hover:border-neon-cyan hover:text-neon-cyan"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-xs font-semibold text-cyber-300">
                [{selected.number}] // {selected.category}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                {selected.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {selected.description}
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-void/75 p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neon-amber">
                    THREAT / PROBLEM
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {selected.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-cyber-500/25 bg-cyber-500/5 p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyber-300">
                    HARDENED SOLUTION
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {selected.solution}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  KEY CAPABILITIES
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-200">
                  {selected.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyber-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-800 pt-5">
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-cyber-outline"
                >
                  <Github className="h-4 w-4" />
                  View on GitHub
                </a>
                {selected.demo && (
                  <a
                    href={selected.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-cyber"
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
