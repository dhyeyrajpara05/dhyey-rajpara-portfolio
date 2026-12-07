import { motion } from 'framer-motion';
import { Award, Check, Copy, FileText, GraduationCap, Printer, Shield } from 'lucide-react';
import { useState } from 'react';
import { socialLinks } from '../data/portfolio';

/**
 * Editorial Resume / CV section with structured credentials and Print-to-PDF support.
 */
export function ResumeSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('rajpara2005@gmail.com');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = socialLinks.email;
    }
  };

  return (
    <section id="resume" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sec-emerald">
              05 // CURRICULUM VITAE
            </p>
            <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight text-charcoal sm:text-5xl">
              Interactive <span className="italic">Resume</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-editorial"
            >
              <Printer className="h-4 w-4" />
              Save / Print PDF
            </button>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-editorial-outline"
            >
              {copied ? <Check className="h-4 w-4 text-sec-emerald" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Email Copied' : 'Copy Email'}
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="editorial-card mt-10 p-6 sm:p-10"
        >
          {/* Resume Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-charcoal/10 pb-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-serif text-3xl font-semibold text-charcoal">
                Dhyey Rajpara
              </h3>
              <p className="mt-1 font-mono text-xs text-sec-emerald">
                Software Developer &amp; Cyber Security Engineer
              </p>
            </div>
            <div className="flex flex-wrap gap-2 font-mono text-[11px] text-muted">
              <span className="rounded-full border border-charcoal/12 bg-sand/75 px-3 py-1">
                rajpara2005@gmail.com
              </span>
              <span className="rounded-full border border-charcoal/12 bg-sand/75 px-3 py-1">
                github.com/dhyeyrajpara05
              </span>
            </div>
          </div>

          {/* Resume Columns */}
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {/* Education & Leadership */}
            <div className="space-y-6">
              <div>
                <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-sec-emerald">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Education
                </p>
                <div className="mt-3 rounded-2xl bg-pastel-green/45 p-4">
                  <p className="font-serif text-xl font-semibold text-charcoal">
                    Master of Cyber Security
                  </p>
                  <p className="mt-0.5 text-sm text-charcoal/80">
                    Deakin University · GIFT City Campus
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-muted">
                    2026 — Present · Offensive/Defensive Security &amp; DevSecOps
                  </p>
                </div>
              </div>

              <div>
                <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-sec-emerald">
                  <Award className="h-3.5 w-3.5" />
                  Leadership &amp; Roles
                </p>
                <div className="mt-3 space-y-3">
                  <div className="rounded-2xl border border-charcoal/10 bg-sand/50 p-4">
                    <p className="font-medium text-charcoal">
                      Co-Lead — PT GUI Stream (Hardhat Enterprises)
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      Co-leading Design, Development &amp; Integration for the Deakin Detonator Toolkit (React, TypeScript, Tauri &amp; Rust).
                    </p>
                  </div>
                  <div className="rounded-2xl border border-charcoal/10 bg-sand/50 p-4">
                    <p className="font-medium text-charcoal">
                      Lead CTF Architect (Deakin Research &amp; Tech Club)
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      Architected EcoCypher &amp; CTF-CORE for 50 teams and 200+ players with PBKDF2-SHA256, Upstash Redis CAS, and 64 Vitest tests.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Stack & Highlights */}
            <div className="space-y-6">
              <div>
                <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-sec-emerald">
                  <Shield className="h-3.5 w-3.5" />
                  Security &amp; Engineering Stack
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    'Kali Linux',
                    'Burp Suite',
                    'Wireshark',
                    'OWASP ZAP',
                    'Jenkins DevSecOps',
                    'React & TypeScript',
                    'Node.js & Express',
                    'Tauri & Rust',
                    'Upstash Redis',
                    'Cloudflare Turnstile',
                    'Docker',
                    'Vitest',
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-charcoal/12 bg-pastel-blue/45 px-3 py-1 font-mono text-[11px] text-charcoal/85"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-sec-emerald">
                  <FileText className="h-3.5 w-3.5" />
                  Selected Outcomes
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-charcoal/85">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sec-emerald" />
                    <span>Engineered dual-backend CTF infrastructure handling 200+ concurrent players with zero plaintext flags.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sec-emerald" />
                    <span>Built a 7-stage Jenkins Continuous Delivery &amp; DevSecOps pipeline with automated SAST &amp; security scans.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sec-emerald" />
                    <span>Shipped interactive BEC &amp; Supply Chain threat awareness modules and production client web apps.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
