import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  AtSign,
  BadgeCheck,
  Braces,
  Bug,
  Code2,
  Github,
  Globe2,
  GraduationCap,
  Linkedin,
  LockKeyhole,
  Network,
  Shield,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { skills, socialLinks, stats } from './data/portfolio';

const ROLES = [
  'Master of Cyber Security @ Deakin',
  'Full-Stack & CTF Platform Builder',
  'Co-Lead PT-GUI @ Hardhat Enterprises',
  'DevSecOps & AppSec Practitioner',
];

const SECURITY_PRACTICE = [
  {
    icon: Network,
    title: 'Network Security',
    desc: 'Mapping systems, traffic flows, and defensive controls that keep infrastructure resilient.',
    tools: 'NMAP · WIRESHARK',
  },
  {
    icon: Globe2,
    title: 'Web App Security',
    desc: 'Defending authentication, sessions, rate limits, and APIs against real-world abuse.',
    tools: 'BURP SUITE · OWASP',
  },
  {
    icon: Code2,
    title: 'Secure Engineering',
    desc: 'Shipping production apps with PBKDF2 hashing, HMAC tokens, CSP, and Turnstile gates.',
    tools: 'TYPESCRIPT · SONARQUBE',
  },
  {
    icon: Bug,
    title: 'Vulnerability Analysis',
    desc: 'Identifying flaws, reproducing impact responsibly, and writing clean remediations.',
    tools: 'OWASP ZAP · KALI',
  },
  {
    icon: ShieldCheck,
    title: 'DevSecOps Pipelines',
    desc: 'Automating build, test, static analysis, and security scan gates in CI/CD.',
    tools: 'JENKINS · DOCKER',
  },
  {
    icon: Braces,
    title: 'Threat Modeling',
    desc: 'Analyzing attack paths early—from CTF anti-cheat design to enterprise BEC defenses.',
    tools: 'THREAT MODELING · MITRE',
  },
];

function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;
    let raf = 0;
    const t0 = performance.now();
    const dur = 900;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      setVal(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [started, to]);

  return (
    <motion.span
      onViewportEnter={() => setStarted(true)}
      viewport={{ once: true }}
      className="tabular-nums"
    >
      {val}
      {suffix}
    </motion.span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.55 }}
    >
      <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-orange-600">
        {eyebrow}
      </span>
      <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-2 max-w-xl text-[15px] text-zinc-600">{subtitle}</p>}
    </motion.div>
  );
}

export function App() {
  const reduce = useReducedMotion();
  const [loading, setLoading] = useState(true);
  const [roleIdx, setRoleIdx] = useState(0);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), reduce ? 120 : 1050);
    return () => window.clearTimeout(t);
  }, [reduce]);

  useEffect(() => {
    const t = window.setInterval(() => setRoleIdx((i) => (i + 1) % ROLES.length), 2600);
    return () => window.clearInterval(t);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FFFDF9] text-zinc-900">
      <AnimatePresence>{loading && <LoadingScreen done={!loading} />}</AnimatePresence>

      {/* Ambient warm orange background orbs for glassmorphism */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="orb-a absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-orange-300/25 blur-3xl" />
        <div className="orb-b absolute -right-24 top-1/3 h-[460px] w-[460px] rounded-full bg-amber-300/20 blur-3xl" />
        <div className="orb-a absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full bg-orange-200/25 blur-3xl" />
      </div>

      <Navbar />

      <main>
        {/* HERO */}
        <section id="home" className="relative mx-auto max-w-6xl px-5 pb-16 pt-32 sm:px-8 sm:pt-36">
          <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-orange-700">
                <span className="h-2 w-2 animate-pulse rounded-full bg-orange-500" />
                Deakin University · GIFT City
              </span>

              <h1 className="mt-6 font-display text-5xl font-bold leading-[1.03] tracking-tight text-zinc-900 sm:text-7xl">
                Dhyey{' '}
                <span className="bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 bg-clip-text text-transparent">
                  Rajpara.
                </span>
              </h1>

              <div className="mt-5 flex h-7 items-center gap-2 font-mono text-sm text-zinc-700">
                <span className="font-bold text-orange-600">&gt;</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIdx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    {ROLES[roleIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-[17px]">
                I ship code, secure applications, and build live platforms—from production university CTF systems to full-stack products and Jenkins DevSecOps pipelines.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className="btn-primary">
                  Explore GitHub Projects <ArrowRight size={16} />
                </a>
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glass"
                >
                  <Github size={16} /> @dhyeyrajpara05 <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.div>

            {/* Frosted glass security identity card */}
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="glass-panel overflow-hidden p-6">
                <div className="flex items-center justify-between border-b border-orange-100 pb-4 font-mono text-xs text-zinc-500">
                  <span className="flex items-center gap-2">
                    <Terminal size={14} className="text-orange-600" />
                    dhyey@gift-city — profile
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-2.5 py-0.5 text-[10px] font-semibold text-orange-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                    ACTIVE
                  </span>
                </div>

                <div className="my-6 flex items-center gap-4">
                  <div className="relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-[0_12px_28px_-8px_rgba(234,88,12,0.6)]">
                    <ShieldCheck size={30} />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-orange-600">
                      I ship code. The repo is the proof.
                    </p>
                    <p className="mt-1 font-display text-xl font-bold text-zinc-900">
                      Cyber Security &amp; Engineering
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 font-mono text-xs">
                  {[
                    ['01', 'degree', 'Master of Cyber Security'],
                    ['02', 'campus', 'Deakin GIFT City, India'],
                    ['03', 'leadership', 'Co-Lead PT-GUI (Hardhat)'],
                    ['04', 'latest.ship', 'EcoCypher & CTF-CORE'],
                  ].map(([idx, key, val]) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between rounded-xl border border-orange-100/80 bg-white/75 px-3.5 py-2.5"
                    >
                      <span className="text-zinc-500">
                        <b className="mr-2 font-normal text-orange-500">{idx}</b>
                        {key}
                      </span>
                      <span className="font-semibold text-zinc-900">{val}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-3 text-white">
                  <span className="flex items-center gap-2 text-xs font-semibold">
                    <LockKeyhole size={15} />
                    Building with security by default
                  </span>
                  <BadgeCheck size={17} />
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mt-12 flex justify-center">
            <a
              href="#stats"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 transition hover:text-orange-600"
            >
              Scroll to explore <ArrowDown size={14} />
            </a>
          </div>
        </section>

        {/* STATS */}
        <section id="stats" className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="glass-panel grid grid-cols-2 divide-y divide-orange-100 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 text-center sm:p-7"
              >
                <p className="font-display text-3xl font-bold text-orange-600 sm:text-4xl">
                  <CountUp to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 font-mono text-xs text-zinc-600">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <SectionHeading
            eyebrow="01 / About Me"
            title="Curiosity, backed by shipped code."
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-panel p-7 sm:p-8"
            >
              <p className="font-display text-xl font-semibold leading-snug text-zinc-900 sm:text-2xl">
                I’m a <span className="text-orange-600">Master of Cyber Security</span> student at Deakin University (GIFT City), combining offensive/defensive security with full-stack engineering.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-zinc-600">
                From architecting live university CTF platforms like EcoCypher and CTF-CORE for 200+ players to co-leading the PT-GUI Design, Development &amp; Integration stream on the Deakin Detonator Toolkit, I focus on practical security engineering that holds up in production.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#projects" className="btn-primary py-2.5 text-xs">
                  See my work <ArrowRight size={15} />
                </a>
                <a href="#contact" className="btn-glass py-2.5 text-xs">
                  Get in touch
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-panel flex flex-col justify-between p-7 sm:p-8"
            >
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-orange-100 text-orange-600">
                  <GraduationCap size={24} />
                </span>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-orange-600">
                    Current Focus
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-zinc-900">
                    Master of Cyber Security
                  </h3>
                  <p className="text-sm text-zinc-600">
                    Deakin University · GIFT City Campus, Surat/Gandhinagar
                  </p>
                </div>
              </div>

              <div className="my-6 h-px bg-orange-100" />

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Currently Active In
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    'PT-GUI Co-Lead (Hardhat)',
                    'Deakin Research & Tech Club',
                    'CTF Platform Architecture',
                    'Analytics for Security & Privacy',
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-medium text-orange-800"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECURITY PRACTICE */}
        <section id="security" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionHeading
            eyebrow="02 / Security Practice"
            title="Security is built in, not bolted on."
            subtitle="Practical areas I apply across applications, pipelines, and labs."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SECURITY_PRACTICE.map((c, i) => (
              <motion.article
                key={c.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="glass-panel flex flex-col p-6 transition-colors hover:border-orange-400/80"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-orange-100 text-orange-600">
                    <c.icon size={20} />
                  </span>
                  <span className="font-mono text-xs text-zinc-400">0{i + 1}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-zinc-900">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{c.desc}</p>
                <span className="mt-auto pt-4 font-mono text-[11px] font-medium tracking-wider text-orange-600">
                  {c.tools}
                </span>
              </motion.article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionHeading
            eyebrow="03 / Toolkit"
            title="Languages, security tools & cloud."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {skills.map((group, i) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="glass-panel p-6"
              >
                <h3 className="flex items-center gap-2 font-display text-lg font-bold text-zinc-900">
                  <Sparkles size={17} className="text-orange-500" />
                  {group.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-orange-200/70 bg-white/80 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-orange-400 hover:bg-orange-50 hover:text-orange-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <ProjectsSection />

        {/* EXPERIENCE & EDUCATION */}
        <section id="experience" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <SectionHeading
            eyebrow="05 / Journey"
            title="Experience &amp; Education."
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="space-y-5">
              <div className="glass-panel p-6">
                <span className="rounded-full bg-orange-100 px-3 py-1 font-mono text-[11px] font-semibold uppercase text-orange-700">
                  Leadership · Open Source
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-zinc-900">
                  Co-Lead, Design, Dev &amp; Integration — Hardhat Enterprises
                </h3>
                <p className="mt-1 text-sm text-zinc-600">
                  Co-leading the PT-GUI stream for the Deakin Detonator Toolkit (Tauri, React, Mantine), shipping validation fixes and UI improvements.
                </p>
              </div>

              <div className="glass-panel p-6">
                <span className="rounded-full bg-orange-100 px-3 py-1 font-mono text-[11px] font-semibold uppercase text-orange-700">
                  Event Engineering · Deakin R&amp;T Club
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-zinc-900">
                  EcoCypher &amp; CTF-CORE Platform Architect
                </h3>
                <p className="mt-1 text-sm text-zinc-600">
                  Built and deployed the live CTF &amp; Shark Tank platform for ~50 teams / ~200 students with Upstash Redis, Turnstile, and Pyodide.
                </p>
              </div>

              <div className="glass-panel p-6">
                <span className="rounded-full bg-zinc-100 px-3 py-1 font-mono text-[11px] font-semibold uppercase text-zinc-700">
                  Internship · Full Stack
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-zinc-900">
                  MERN Stack Development
                </h3>
                <p className="mt-1 text-sm text-zinc-600">
                  Built full-stack web features across MongoDB, Express, React, and Node.js with collaborative Git workflows.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div className="glass-panel p-6">
                <span className="rounded-full bg-orange-100 px-3 py-1 font-mono text-[11px] font-semibold uppercase text-orange-700">
                  Postgraduate · Current
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-zinc-900">
                  Master of Cyber Security
                </h3>
                <p className="text-xs font-medium text-orange-600">Deakin University · GIFT City Campus</p>
                <p className="mt-2 text-sm text-zinc-600">
                  Coursework &amp; projects spanning DevSecOps (Jenkins CI/CD), Analytics for Security &amp; Privacy, Web Security, and Network Defense.
                </p>
              </div>

              <div className="glass-panel p-6">
                <span className="rounded-full bg-zinc-100 px-3 py-1 font-mono text-[11px] font-semibold uppercase text-zinc-700">
                  Undergraduate
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-zinc-900">
                  Bachelor of Computer Applications (BCA)
                </h3>
                <p className="mt-2 text-sm text-zinc-600">
                  Core foundation in software engineering, databases, object-oriented programming, and computer networks.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8">
          <div className="glass-panel grid gap-10 p-7 sm:p-10 lg:grid-cols-[1fr_0.95fr]">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-orange-600">
                06 / Contact
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-zinc-900 sm:text-4xl">
                Let’s build something secure.
              </h2>
              <p className="mt-3 max-w-md text-[15px] text-zinc-600">
                Open to cyber security collaborations, full-stack engineering roles, and CTF/security tooling projects.
              </p>

              <a
                href={socialLinks.email}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2.5 text-sm font-semibold text-orange-700 transition hover:bg-orange-100"
              >
                <AtSign size={16} /> rajpara2005@gmail.com <ArrowUpRight size={15} />
              </a>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href={socialLinks.github} target="_blank" rel="noreferrer" className="btn-glass py-2 text-xs">
                  <Github size={15} /> GitHub
                </a>
                <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="btn-glass py-2 text-xs">
                  <Linkedin size={15} /> LinkedIn
                </a>
                <a href={socialLinks.tryhackme} target="_blank" rel="noreferrer" className="btn-glass py-2 text-xs">
                  <Shield size={15} /> TryHackMe
                </a>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4 rounded-2xl border border-orange-100 bg-white/80 p-5"
            >
              <div>
                <label htmlFor="c-name" className="mb-1 block text-xs font-semibold text-zinc-700">
                  Name
                </label>
                <input
                  id="c-name"
                  required
                  placeholder="Your name"
                  className="w-full rounded-xl border border-orange-200/80 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-orange-500"
                />
              </div>
              <div>
                <label htmlFor="c-email" className="mb-1 block text-xs font-semibold text-zinc-700">
                  Email
                </label>
                <input
                  id="c-email"
                  required
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-orange-200/80 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-orange-500"
                />
              </div>
              <div>
                <label htmlFor="c-msg" className="mb-1 block text-xs font-semibold text-zinc-700">
                  Message
                </label>
                <textarea
                  id="c-msg"
                  required
                  rows={3}
                  placeholder="What are we building?"
                  className="w-full rounded-xl border border-orange-200/80 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-orange-500"
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                {sent ? 'Message noted!' : 'Send message'} <ArrowRight size={15} />
              </button>
            </form>
          </div>

          <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-orange-200/60 pt-6 text-xs text-zinc-500">
            <span className="font-display font-semibold text-zinc-800">
              Dhyey Rajpara · Built the way the contribution graph should be read: by what shipped.
            </span>
            <span className="font-mono text-orange-600">White &amp; Orange Glass UI</span>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
