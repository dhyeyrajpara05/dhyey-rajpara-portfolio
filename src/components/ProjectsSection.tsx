import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronRight, Code2, Github, Globe2, Shield, ShieldCheck, Terminal, Wrench, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { projects, socialLinks, type Project } from '../data/portfolio';

const FILTERS: { key: 'ALL' | Project['kind']; label: string }[] = [
  { key: 'ALL', label: 'All Projects' },
  { key: 'SECURITY', label: 'Security & CTF' },
  { key: 'FULL STACK', label: 'Full Stack' },
  { key: 'DEVSECOPS', label: 'DevSecOps' },
  { key: 'TOOLS', label: 'Tools & Research' },
];

function KindIcon({ kind }: { kind: Project['kind'] }) {
  switch (kind) {
    case 'SECURITY':
      return <ShieldCheck size={20} />;
    case 'FULL STACK':
      return <Code2 size={20} />;
    case 'DEVSECOPS':
      return <Terminal size={20} />;
    case 'TOOLS':
      return <Wrench size={20} />;
    default:
      return <Globe2 size={20} />;
  }
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<'ALL' | Project['kind']>('ALL');
  const [active, setActive] = useState<Project | null>(null);
  const shown = projects.filter((p) => filter === 'ALL' || p.kind === filter);

  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [active]);

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.55 }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-orange-600">
              04 / GitHub Projects
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              Built &amp; shipped on GitHub.
            </h2>
            <p className="mt-2 max-w-xl text-[15px] text-zinc-600">
              Real repositories—from live CTF platforms and DevSecOps pipelines to full-stack web apps.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects"
            className="glass-pill flex flex-wrap gap-1 rounded-full p-1"
          >
            {FILTERS.map((f) => {
              const selected = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    selected ? 'text-white' : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 shadow-sm"
                    />
                  )}
                  {f.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.article
                layout
                key={p.id}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, delay: i * 0.03 }}
                whileHover={{ y: -5 }}
                onClick={() => setActive(p)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActive(p);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${p.title}`}
                className="glass-panel group flex cursor-pointer flex-col overflow-hidden p-5 transition-colors hover:border-orange-400/80"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-[0_8px_20px_-6px_rgba(234,88,12,0.5)]">
                    <KindIcon kind={p.kind} />
                  </span>
                  <div className="flex items-center gap-2">
                    {p.demo && (
                      <span className="rounded-full bg-orange-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-orange-700">
                        Live
                      </span>
                    )}
                    <span className="font-mono text-xs text-zinc-400">#{p.number}</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-zinc-900 group-hover:text-orange-600 transition-colors">
                    {p.title}
                  </h3>
                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange-600"
                  />
                </div>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-orange-600">
                  {p.category}
                </p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-600">
                  {p.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-orange-200/70 bg-orange-50/70 px-2.5 py-0.5 text-[11px] font-medium text-zinc-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center gap-2 border-t border-orange-100 pt-3.5 text-xs text-zinc-500">
                  <Shield size={13} className="shrink-0 text-orange-500" />
                  <span className="truncate">{p.security}</span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-orange-200/60 pt-6">
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
            All repositories live on GitHub
          </span>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noreferrer"
            className="btn-glass py-2 text-xs"
          >
            <Github size={15} /> Explore @dhyeyrajpara05 <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setActive(null);
            }}
            className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-zinc-950/35 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              className="relative w-full max-w-2xl rounded-3xl border border-orange-200/80 bg-white/95 p-6 shadow-[0_30px_90px_-20px_rgba(249,115,22,0.3)] backdrop-blur-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-orange-200/70 bg-white text-zinc-600 transition hover:border-orange-400 hover:text-orange-600"
              >
                <X size={17} />
              </button>

              <span className="font-mono text-xs font-medium uppercase tracking-widest text-orange-600">
                Project #{active.number} · {active.category}
              </span>
              <h3 id="project-modal-title" className="mt-2 font-display text-3xl font-bold text-zinc-900">
                {active.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-600">{active.description}</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-orange-100 bg-orange-50/50 p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-orange-600">
                    The Challenge
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">{active.problem}</p>
                </div>
                <div className="rounded-2xl border border-orange-100 bg-orange-50/50 p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-orange-600">
                    The Approach
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">{active.solution}</p>
                </div>
              </div>

              <div className="mt-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  Key Highlights
                </p>
                <ul className="mt-2 space-y-1.5">
                  {active.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-zinc-700">
                      <ChevronRight size={15} className="shrink-0 text-orange-500" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {active.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-orange-200/70 bg-orange-50 px-3 py-1 text-xs font-medium text-zinc-700"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-orange-200/70 bg-gradient-to-r from-orange-50 to-amber-50/70 p-4">
                <ShieldCheck size={18} className="mt-0.5 shrink-0 text-orange-600" />
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-orange-700">
                    Security &amp; Engineering
                  </p>
                  <p className="mt-0.5 text-sm text-zinc-700">{active.security}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href={active.github} target="_blank" rel="noreferrer" className="btn-primary">
                  <Github size={16} /> View Repository <ArrowUpRight size={15} />
                </a>
                {active.demo && (
                  <a href={active.demo} target="_blank" rel="noreferrer" className="btn-glass">
                    <Globe2 size={16} /> Live Demo <ArrowUpRight size={15} />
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
