import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Github,
  GraduationCap,
  Lock,
  Mail,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CyberCursor } from './components/CyberCursor';
import { Hero3DElement } from './components/Hero3DElement';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { skills, socialLinks, stats } from './data/portfolio';

const ROLES = [
  'Master of Cyber Security @ Deakin',
  'Co-Lead PT GUI @ Hardhat Enterprises',
  'Architect of EcoCypher & CTF-CORE',
  'Full-Stack & DevSecOps Engineer',
];

const SECURITY_PILLARS = [
  {
    code: '01',
    title: 'Web App & CTF Engineering',
    desc: 'Hardening full-stack platforms with PBKDF2-SHA256 hashing, HMAC single-session tokens, rate limiting, and bot protection.',
  },
  {
    code: '02',
    title: 'Offensive & Defensive Tooling',
    desc: 'Hands-on testing and GUI integration with Kali Linux tools, Burp Suite, Wireshark, OWASP ZAP, and Nmap.',
  },
  {
    code: '03',
    title: 'DevSecOps Automation',
    desc: 'Building 7-stage CI/CD pipelines integrating automated unit tests, SAST code quality gates, and security scanning.',
  },
  {
    code: '04',
    title: 'Security Analytics',
    desc: 'Analyzing threat telemetry, Business Email Compromise lifecycles, and supply-chain risk indicators.',
  },
];

const JOURNEY = [
  {
    period: '2026 — Present',
    title: 'Master of Cyber Security',
    org: 'Deakin University · GIFT City Campus',
    note: 'Specializing in offensive/defensive security, DevSecOps pipelines, and security & privacy analytics.',
  },
  {
    period: '2026',
    title: 'EcoCypher & CTF-CORE',
    org: 'Deakin Research & Technology Club',
    note: 'Architected and shipped live university CTF infrastructure supporting 50 teams, 200+ players, and 64 automated tests.',
  },
  {
    period: '2026',
    title: 'Co-Lead — PT GUI Stream',
    org: 'Hardhat Enterprises · Deakin Detonator Toolkit',
    note: 'Co-leading Design, Development & Integration for a cross-platform penetration testing GUI built on React, Tauri & Rust.',
  },
];

function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const duration = 900;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

export default function App() {
  const [loadingDone, setLoadingDone] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const t1 = window.setTimeout(() => setLoadingDone(true), 950);
    const t2 = window.setTimeout(() => setShowLoader(false), 1400);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#05080F] text-slate-100">
      <CyberCursor />

      <AnimatePresence>
        {showLoader && <LoadingScreen done={loadingDone} />}
      </AnimatePresence>

      {/* Ambient cybersecurity grid, scanlines & neon orbs */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="cyber-grid-bg absolute inset-0 opacity-60" />
        <div className="cyber-scanlines absolute inset-0" />
        <div className="orb-a absolute -left-32 top-16 h-[420px] w-[420px] rounded-full bg-cyber-500/12 blur-3xl" />
        <div className="orb-b absolute -right-28 top-[30%] h-[460px] w-[460px] rounded-full bg-neon-cyan/10 blur-3xl" />
        <div className="orb-a absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-cyber-400/10 blur-3xl" />
      </div>

      <Navbar />

      <main className="pt-24 sm:pt-28">
        {/* HERO */}
        <section id="hero" className="relative pb-16 pt-8 sm:pb-24 sm:pt-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6"
              >
                <div className="cyber-pill inline-flex items-center gap-2 px-3.5 py-1.5 font-mono text-xs font-medium text-cyber-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-cyber-400 shadow-[0_0_8px_#22FF9E]" />
                  <span>DEAKIN UNIVERSITY · GIFT CITY</span>
                </div>

                <h1 className="mt-5 font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-[64px] lg:leading-[1.03]">
                  Dhyey{' '}
                  <span className="bg-gradient-to-r from-cyber-300 via-neon-cyan to-cyber-400 bg-clip-text text-transparent">
                    Rajpara
                  </span>
                  <span className="text-cyber-400">_</span>
                </h1>

                <div className="mt-4 flex h-8 items-center font-mono text-sm font-medium text-neon-cyan sm:text-base">
                  <span className="mr-2 text-cyber-400">root@sec:~$</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROLES[roleIdx]}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28 }}
                    >
                      {ROLES[roleIdx]}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  I engineer hardened applications, live university CTF platforms, and automated DevSecOps pipelines—treating security as architecture, not an afterthought.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a href="#projects" className="btn-cyber">
                    Explore Deployments
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-cyber-outline"
                  >
                    <Github className="h-4 w-4" />
                    @dhyeyrajpara05
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4 font-mono text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5 text-cyber-300">
                    <Terminal className="h-3.5 w-3.5" />
                    $ whoami — dhyey@deakin-cyber
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 text-neon-cyan" />
                    Security-by-design
                  </span>
                </div>
              </motion.div>

              {/* Interactive 3D Element in Hero */}
              <div className="lg:col-span-6">
                <Hero3DElement />
              </div>
            </div>

            <div className="mt-10 flex justify-center lg:justify-start">
              <a
                href="#about"
                className="inline-flex items-center gap-2 font-mono text-xs text-slate-400 transition hover:text-cyber-300"
              >
                <span>SCROLL_TO_SCAN</span>
                <ArrowDown className="h-3.5 w-3.5 animate-bounce text-cyber-400" />
              </a>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="py-6">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {stats.map((s, idx) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="cyber-panel-hover p-5 text-center sm:p-6"
                >
                  <p className="font-display text-3xl font-bold text-cyber-300 sm:text-4xl">
                    <CountUp target={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    {s.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-8 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-7"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyber-300">
                  01 // ABOUT_ME
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Offensive mindset, defensive engineering.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  I am a Master of Cyber Security student at Deakin University (GIFT City), combining offensive/defensive security testing with production full-stack software engineering.
                </p>
                <p className="mt-3 text-base leading-relaxed text-slate-300">
                  From architecting live university CTF platforms like EcoCypher and CTF-CORE for 200+ players to co-leading the PT GUI stream on the Deakin Detonator Toolkit, I build systems engineered to survive real-world adversarial traffic.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="#projects" className="btn-cyber">
                    Inspect Builds
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a href="#contact" className="btn-cyber-outline">
                    Establish Link
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="cyber-panel p-6 sm:p-7 lg:col-span-5"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg border border-cyber-400/40 bg-cyber-500/15 text-cyber-300">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-cyber-300">
                      CURRENT_CLEARANCE
                    </p>
                    <h3 className="font-display text-lg font-bold text-white">
                      Master of Cyber Security
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-sm text-slate-300">
                  Deakin University · GIFT City Campus, Gujarat
                </p>

                <div className="mt-5 border-t border-slate-800 pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    ACTIVE_OPERATIONS
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-200">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyber-400" />
                      PT GUI Co-Lead (Hardhat Enterprises)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan" />
                      Deakin Research &amp; Tech Club CTF Architect
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyber-400" />
                      DevSecOps &amp; Security Analytics
                    </li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECURITY PRACTICE */}
        <section id="security" className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyber-300">
              02 // SECURITY_PRACTICE
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Security is built in, not bolted on.
            </h2>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {SECURITY_PILLARS.map((item, idx) => (
                <motion.div
                  key={item.code}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="cyber-panel-hover p-6"
                >
                  <span className="font-mono text-xs font-semibold text-neon-cyan">
                    [{item.code}] // MODULE
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ARSENAL / SKILLS */}
        <section id="skills" className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyber-300">
              03 // ARSENAL
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Tools, stacks &amp; security platforms.
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {skills.map((group, idx) => (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="cyber-panel-hover p-6"
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-cyber-400" />
                    <h3 className="font-display text-lg font-bold text-white">
                      {group.title}
                    </h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-cyber-500/25 bg-void/80 px-3 py-1.5 font-mono text-xs font-medium text-slate-200 transition hover:border-neon-cyan/60 hover:text-neon-cyan"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <ProjectsSection />

        {/* JOURNEY */}
        <section id="journey" className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyber-300">
              05 // TIMELINE
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Recent milestones.
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {JOURNEY.map((step, idx) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  className="cyber-panel-hover p-6"
                >
                  <span className="inline-block rounded border border-cyber-500/35 bg-cyber-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyber-300">
                    {step.period}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-medium text-neon-cyan">
                    {step.org}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {step.note}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="pb-20 pt-10 sm:pb-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="cyber-panel relative overflow-hidden p-8 text-center sm:p-12"
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyber-300">
                06 // ESTABLISH_CONNECTION
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Let&apos;s build something hardened.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
                Open to cybersecurity roles, CTF collaborations, and full-stack security engineering projects.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a href={socialLinks.email} className="btn-cyber">
                  <Mail className="h-4 w-4" />
                  rajpara2005@gmail.com
                </a>
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-cyber-outline"
                >
                  <Github className="h-4 w-4" />
                  GitHub Profile
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* FOCUSED FOOTER */}
      <footer className="border-t border-cyber-500/20 bg-[#04070D]/90 py-8 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-display text-base font-bold text-white">
              Dhyey Rajpara
            </p>
            <a
              href={socialLinks.email}
              className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-cyber-300 transition hover:text-neon-cyan"
            >
              <Mail className="h-3.5 w-3.5" />
              rajpara2005@gmail.com
            </a>
          </div>

          <div className="flex flex-col gap-1.5 text-left font-mono text-xs text-slate-400 sm:text-right">
            <span className="inline-flex items-center gap-1.5 sm:justify-end">
              <GraduationCap className="h-3.5 w-3.5 text-neon-cyan" />
              Master of Cyber Security · Deakin University (GIFT City)
            </span>
            <span className="inline-flex items-center gap-1.5 sm:justify-end">
              <Award className="h-3.5 w-3.5 text-cyber-400" />
              Co-Lead PT GUI @ Hardhat Enterprises · Architect of EcoCypher &amp; CTF-CORE
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
