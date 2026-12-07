import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const EXPERIENCES = [
  {
    period: '2026 — Present',
    role: 'Co-Lead — PT GUI Stream',
    org: 'Hardhat Enterprises · Deakin Detonator Toolkit',
    location: 'Deakin University · GIFT City',
    bg: 'bg-pastel-green/70',
    highlights: [
      'Co-leading the Design, Development & Integration stream for a cross-platform penetration testing GUI.',
      'Architecting modular React, TypeScript, and Tauri (Rust) workflows wrapping Kali Linux security tools.',
    ],
    tags: ['React', 'TypeScript', 'Tauri', 'Rust', 'Kali Linux'],
  },
  {
    period: '2026',
    role: 'Lead CTF Platform Architect',
    org: 'Deakin Research & Technology Club · EcoCypher & CTF-CORE',
    location: 'Deakin University · GIFT City',
    bg: 'bg-pastel-blue/70',
    highlights: [
      'Engineered live Capture The Flag infrastructure supporting ~50 teams and 200+ concurrent players.',
      'Implemented PBKDF2-SHA256 flag/password verification, HMAC single-session enforcement, Upstash Redis CAS state, and 64 Vitest unit & API tests.',
    ],
    tags: ['Vercel Serverless', 'Upstash Redis', 'Cloudflare Turnstile', 'Pyodide', 'Vitest'],
  },
  {
    period: '2025 — 2026',
    role: 'Full-Stack & DevSecOps Builder',
    org: 'Independent & Academic Security Projects',
    location: 'Gujarat, India',
    bg: 'bg-pastel-beige/85',
    highlights: [
      'Built 7-stage Jenkins Continuous Delivery & DevSecOps pipelines integrating automated testing and SAST security scans.',
      'Developed CyberShield Portal (BEC & Supply Chain Threat Awareness) and production client web apps like Preety Salon.',
    ],
    tags: ['Jenkins DevSecOps', 'OWASP ZAP', 'Node.js', 'Express', 'Firebase'],
  },
];

/**
 * Editorial Work Experience section highlighting leadership, CTF engineering, and DevSecOps roles.
 */
export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sec-emerald">
            02 // CAREER &amp; LEADERSHIP
          </p>
          <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight text-charcoal sm:text-5xl">
            Work <span className="italic">Experience</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Roles across offensive/defensive security tooling, live competition infrastructure, and full-stack engineering.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="editorial-card group overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-charcoal/10 pb-5 md:flex-row md:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className={`inline-flex items-center gap-1.5 rounded-full border border-charcoal/12 px-3 py-1 font-mono text-[11px] font-medium text-charcoal ${exp.bg}`}>
                      <Calendar className="h-3 w-3 text-sec-emerald" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted">
                      <MapPin className="h-3 w-3" />
                      {exp.location}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
                    {exp.role}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 font-sans text-sm font-medium text-sec-emerald">
                    <Briefcase className="h-3.5 w-3.5" />
                    {exp.org}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 md:max-w-xs md:justify-end">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-charcoal/12 bg-sand/80 px-3 py-1 font-mono text-[10px] text-charcoal/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="mt-5 space-y-2 text-sm leading-relaxed text-muted">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sec-emerald" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
