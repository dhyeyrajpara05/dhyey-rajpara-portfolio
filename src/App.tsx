import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import QRCode from 'qrcode';
import { lazy, Suspense, useEffect, useState } from 'react';
import { DigitalCardPage } from './components/DigitalCardPage';
import { EditorialCursor } from './components/EditorialCursor';
import { FloatingIDCard } from './components/FloatingIDCard';
import { IntroBackground, useIntroPointer } from './components/IntroBackground';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { socialLinks } from './data/portfolio';

const ExperienceSection = lazy(() =>
  import('./components/ExperienceSection').then((m) => ({ default: m.ExperienceSection })),
);
const ProjectsSection = lazy(() =>
  import('./components/ProjectsSection').then((m) => ({ default: m.ProjectsSection })),
);
const ResumeSection = lazy(() =>
  import('./components/ResumeSection').then((m) => ({ default: m.ResumeSection })),
);
const HowIWorkSection = lazy(() =>
  import('./components/HowIWorkSection').then((m) => ({ default: m.HowIWorkSection })),
);

const CAPABILITIES = [
  {
    name: 'Cyber Security',
    detail: 'PBKDF2-SHA256 auth, HMAC single-session enforcement & threat modeling.',
  },
  {
    name: 'CTF Architecture',
    detail: 'EcoCypher & CTF-CORE engineered for 50 teams and 200+ concurrent players.',
  },
  {
    name: 'React & TypeScript',
    detail: 'Full-stack interfaces with smooth Framer Motion & resilient API design.',
  },
  {
    name: 'DevSecOps',
    detail: '7-stage Jenkins CI/CD pipelines with automated testing & SAST gates.',
  },
  {
    name: 'Tauri & Rust',
    detail: 'Co-Leading PT-GUI desktop tooling for the Deakin Detonator Toolkit.',
  },
];

export default function App() {
  const [isCardView, setIsCardView] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('card') === '1';
  });
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [loadingDone, setLoadingDone] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [activeCap, setActiveCap] = useState(0);
  const introPointer = useIntroPointer();

  const cardUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?card=1`
      : 'https://dhyeyrajpara05.github.io/dhyey-rajpara-portfolio/?card=1';

  useEffect(() => {
    QRCode.toDataURL(cardUrl, {
      width: 240,
      margin: 1,
      color: { dark: '#1C1B18', light: '#F7F5F0' },
    })
      .then(setQrDataUrl)
      .catch(() => {});
  }, [cardUrl]);

  useEffect(() => {
    const onPopState = () => {
      setIsCardView(new URLSearchParams(window.location.search).get('card') === '1');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openCardView = () => {
    window.history.pushState({}, '', `${window.location.pathname}?card=1`);
    setIsCardView(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeCardView = () => {
    window.history.pushState({}, '', window.location.pathname);
    setIsCardView(false);
  };

  useEffect(() => {
    const t1 = window.setTimeout(() => setLoadingDone(true), 650);
    const t2 = window.setTimeout(() => setShowLoader(false), 1150);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (isCardView) {
    return (
      <MotionConfig reducedMotion="user">
        <DigitalCardPage onBack={closeCardView} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-ivory text-charcoal">
      <EditorialCursor />

      <AnimatePresence>
        {showLoader && <LoadingScreen done={loadingDone} />}
      </AnimatePresence>

      <Navbar />

      <main>
        {/* SECTION 1: INTRO / LANDING SCREEN */}
        <section
          id="intro"
          onMouseEnter={() => introPointer.setHovered(true)}
          onMouseLeave={() => {
            introPointer.setHovered(false);
            introPointer.mouseX.set(0);
            introPointer.mouseY.set(0);
          }}
          onMouseMove={introPointer.onMouseMove}
          className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pt-16 text-center"
        >
          <IntroBackground
            mouseX={introPointer.mouseX}
            mouseY={introPointer.mouseY}
            hovered={introPointer.hovered}
          />
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-w-2xl"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-sec-emerald">
              Portfolio · 2026
            </p>

            <h1 className="mt-5 font-script text-6xl text-charcoal sm:text-7xl md:text-8xl">
              Dhyey Rajpara
            </h1>

            <p className="mt-4 font-sans text-xs uppercase tracking-[0.26em] text-muted sm:text-sm">
              Software Developer &amp; Cyber Security Engineer
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs font-medium tracking-wide text-charcoal/75">
              <a href="#about" className="transition hover:text-sec-emerald">
                Introduction
              </a>
              <span className="text-charcoal/25">·</span>
              <a href="#work" className="transition hover:text-sec-emerald">
                Selected Work
              </a>
              <span className="text-charcoal/25">·</span>
              <a href="#process" className="transition hover:text-sec-emerald">
                How I Work
              </a>
              <span className="text-charcoal/25">·</span>
              <a href="#contact" className="transition hover:text-sec-emerald">
                Contact
              </a>
            </div>
          </motion.div>

          <a
            href="#about"
            aria-label="Scroll to introduction"
            className="absolute bottom-10 inline-flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted transition hover:text-charcoal"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </section>

        {/* SECTION 2: HERO / EDITORIAL INTRODUCTION */}
        <section id="about" className="py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid items-center gap-14 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-sec-emerald">
                  01 // INTRODUCTION
                </p>

                <h2 className="mt-4 font-serif text-5xl font-medium leading-[1.06] tracking-tight text-charcoal sm:text-6xl lg:text-[68px]">
                  Hello, I&apos;m Dhyey.
                </h2>

                <p className="mt-3 font-serif text-2xl italic text-charcoal/80 sm:text-3xl">
                  A software developer with a cybersecurity mindset.
                </p>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                  Currently pursuing my Master of Cyber Security at Deakin University (GIFT City), I bridge thoughtful interface design with resilient engineering—architecting live CTF platforms like EcoCypher &amp; CTF-CORE and co-leading the PT-GUI stream at Hardhat Enterprises.
                </p>

                {/* Interactive Animated Hover Strip */}
                <div className="mt-7 rounded-2xl border border-charcoal/10 bg-[#FCFBF8]/80 p-4 shadow-card">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted">
                    <span>Hover to inspect focus</span>
                    <span className="text-sec-emerald">0{activeCap + 1} / 0{CAPABILITIES.length}</span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {CAPABILITIES.map((cap, idx) => {
                      const isCurrent = activeCap === idx;
                      return (
                        <button
                          key={cap.name}
                          type="button"
                          onMouseEnter={() => setActiveCap(idx)}
                          onFocus={() => setActiveCap(idx)}
                          className={`relative isolate rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                            isCurrent
                              ? 'text-ivory'
                              : 'border border-charcoal/15 bg-sand/85 text-charcoal/85 hover:border-charcoal/35'
                          }`}
                        >
                          {isCurrent && (
                            <motion.span
                              layoutId="hero-cap-pill"
                              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                              className="absolute inset-0 z-0 rounded-full bg-charcoal"
                            />
                          )}
                          <span className="relative z-10">{cap.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3 min-h-[24px] border-t border-charcoal/10 pt-2.5">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={CAPABILITIES[activeCap].name}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className="text-xs leading-relaxed text-charcoal/85"
                      >
                        <span className="mr-1.5 font-mono text-[10px] text-sec-emerald">&gt;</span>
                        {CAPABILITIES[activeCap].detail}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <a href="#work" className="btn-editorial">
                    View Selected Work
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-editorial-outline"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-editorial-outline"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                </div>
              </motion.div>

              <div className="lg:col-span-5">
                <FloatingIDCard />
              </div>
            </div>
          </div>
        </section>

        {/* WORK EXPERIENCE, SELECTED WORK, HOW I WORK & RESUME (lazy-loaded) */}
        <Suspense fallback={null}>
          <ExperienceSection />
          <ProjectsSection />
          <HowIWorkSection />
          <ResumeSection />
        </Suspense>

        {/* SECTION 5: CONTACT / FINAL CTA */}
        <section id="contact" className="py-24 sm:py-32">
          <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55 }}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-sec-emerald">
                04 // COLLABORATE
              </p>

              <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-charcoal sm:text-6xl">
                Let&apos;s Build Something{' '}
                <span className="italic text-sec-emerald">Beautiful</span>.
              </h2>

              <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                Available for cybersecurity engineering roles, CTF platform builds, and full-stack software collaborations.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a href={socialLinks.email} className="btn-editorial">
                  <Mail className="h-4 w-4" />
                  rajpara2005@gmail.com
                </a>
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-editorial-outline"
                >
                  <Github className="h-4 w-4" />
                  @dhyeyrajpara05
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-editorial-outline"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              {/* Scannable Digital Contact / QR Card */}
              <a
                href="?card=1"
                onClick={(e) => {
                  e.preventDefault();
                  openCardView();
                }}
                className="group mx-auto mt-12 flex max-w-md flex-col items-center gap-5 rounded-3xl border border-charcoal/10 bg-[#FCFBF8] p-6 text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-sec-emerald/40 hover:shadow-editorial sm:flex-row"
              >
                <div className="shrink-0 rounded-2xl border border-charcoal/10 bg-ivory p-2.5">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt="Scan to open Dhyey Rajpara Digital ID Card"
                      className="h-24 w-24 rounded-lg"
                    />
                  ) : (
                    <div className="h-24 w-24 animate-pulse rounded-lg bg-sand" />
                  )}
                </div>

                <div className="text-center sm:text-left">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-pastel-green px-2.5 py-0.5 font-mono text-[10px] font-medium text-sec-emerald">
                    <ShieldCheck className="h-3 w-3" />
                    SCAN OR TAP · DIGITAL ID
                  </span>
                  <p className="mt-2 font-serif text-xl font-semibold text-charcoal group-hover:text-sec-emerald transition-colors">
                    Dhyey Rajpara
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-muted">
                    rajpara2005@gmail.com
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-charcoal/70">
                    Open Mobile ID Card
                    <ArrowUpRight className="h-3 w-3" />
                  </p>
                </div>
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      {/* FOCUSED FOOTER */}
      <footer className="border-t border-charcoal/10 bg-sand/45 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-serif text-lg font-semibold text-charcoal">
              Dhyey Rajpara
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-4 font-mono text-xs">
              <a
                href={socialLinks.email}
                className="inline-flex items-center gap-1.5 text-sec-emerald transition hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                rajpara2005@gmail.com
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-charcoal/80 transition hover:text-sec-emerald hover:underline"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-1 text-left font-mono text-xs text-muted sm:text-right">
            <span className="inline-flex items-center gap-1.5 sm:justify-end">
              <GraduationCap className="h-3.5 w-3.5 text-charcoal" />
              Master of Cyber Security · Deakin University (GIFT City)
            </span>
            <span className="inline-flex items-center gap-1.5 sm:justify-end">
              <Award className="h-3.5 w-3.5 text-sec-emerald" />
              Co-Lead PT GUI @ Hardhat Enterprises · Architect of EcoCypher &amp; CTF-CORE
            </span>
          </div>
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
}
