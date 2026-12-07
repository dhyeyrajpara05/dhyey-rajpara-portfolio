import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Check,
  Copy,
  FileText,
  GraduationCap,
  MapPin,
  Phone,
  Printer,
  Shield,
} from 'lucide-react';
import { useState } from 'react';
import { socialLinks } from '../data/portfolio';

const TECHNICAL_SKILLS = [
  {
    group: 'Security',
    items: 'Penetration testing, Metasploit, MsfVenom, Nmap, Burp Suite, OWASP Top 10, CTF design',
  },
  {
    group: 'DevSecOps',
    items: 'Jenkins, CI/CD pipelines, SonarQube (SAST), Trivy, Prometheus, Git & GitHub',
  },
  {
    group: 'Programming',
    items: 'Python, JavaScript, SQL, React, Node.js, Express, HTML/CSS',
  },
  {
    group: 'Analytics',
    items: 'Security analytics, predictive analytics',
  },
  {
    group: 'Platforms',
    items: 'Kali Linux, Linux, Windows, VS Code, GitHub Pages',
  },
];

/**
 * Full editorial Resume / CV section populated from Dhyey Rajpara's official resume,
 * with Save/Print PDF and Copy Email actions.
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
              Curriculum <span className="italic">Vitae</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => window.print()} className="btn-editorial">
              <Printer className="h-4 w-4" />
              Save / Print PDF
            </button>
            <button type="button" onClick={handleCopyEmail} className="btn-editorial-outline">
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
          <div className="border-b border-charcoal/10 pb-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                  Dhyey Rajpara
                </h3>
                <p className="mt-1 font-mono text-xs text-sec-emerald">
                  Master of Cyber Security · Software Developer &amp; Security Engineer
                </p>
              </div>
              <div className="flex flex-wrap gap-2 font-mono text-[11px] text-muted">
                <span className="inline-flex items-center gap-1 rounded-full border border-charcoal/12 bg-sand/75 px-3 py-1">
                  <MapPin className="h-3 w-3 text-sec-emerald" />
                  Surat, India
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-charcoal/12 bg-sand/75 px-3 py-1">
                  <Phone className="h-3 w-3 text-sec-emerald" />
                  +91 79907 16578
                </span>
                <span className="rounded-full border border-charcoal/12 bg-sand/75 px-3 py-1">
                  rajpara2005@gmail.com
                </span>
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-charcoal/12 bg-sand/75 px-3 py-1 transition hover:border-sec-emerald hover:text-sec-emerald"
                >
                  github.com/dhyeyrajpara05
                </a>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-charcoal/85">
              Master of Cyber Security student at Deakin University with a software development foundation (BCA). Hands-on with penetration testing tools (Metasploit, Nmap, Burp Suite), secure CI/CD pipelines (Jenkins, SonarQube, Trivy) and CTF challenge design. Co-leading a development stream on an industry capstone that builds a GUI for offensive security tools. Seeking penetration testing, cyber security analyst and DevSecOps roles and internships.
            </p>
          </div>

          {/* Education & Industry Experience */}
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {/* Education */}
            <div className="space-y-4">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-sec-emerald">
                <GraduationCap className="h-3.5 w-3.5" />
                Education
              </p>

              <div className="rounded-2xl bg-pastel-green/45 p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-serif text-xl font-semibold text-charcoal">
                    Deakin University
                  </p>
                  <span className="font-mono text-[11px] text-muted">
                    GIFT City, India · Jul 2026 – Present
                  </span>
                </div>
                <p className="mt-0.5 text-sm font-medium text-charcoal/85">
                  Master of Cyber Security (Professional)
                </p>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-charcoal/80">
                  <li>· Relevant units: Analytics for Security &amp; Privacy, Applied Software Engineering, Predictive Analytics, Capstone Team Project</li>
                  <li>· High Distinction for the SIT753 Jenkins DevSecOps pipeline project</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-charcoal/10 bg-sand/55 p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-serif text-xl font-semibold text-charcoal">
                    SD Jain International College
                  </p>
                  <span className="font-mono text-[11px] text-muted">
                    Surat, India · 2023 – 2026
                  </span>
                </div>
                <p className="mt-0.5 text-sm font-medium text-charcoal/85">
                  Bachelor of Computer Applications (BCA)
                </p>
                <p className="mt-2 text-xs leading-relaxed text-charcoal/80">
                  · Coursework in programming, databases, computer networks and full-stack web development
                </p>
              </div>
            </div>

            {/* Industry Project Experience & Resume Projects */}
            <div className="space-y-6">
              <div>
                <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-sec-emerald">
                  <Briefcase className="h-3.5 w-3.5" />
                  Industry Project Experience
                </p>
                <div className="mt-4 rounded-2xl border border-charcoal/10 bg-pastel-blue/40 p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-serif text-xl font-semibold text-charcoal">
                      Hardhat Enterprises – Deakin Detonator Toolkit (PT-GUI)
                    </p>
                    <span className="font-mono text-[11px] text-muted">
                      Capstone, Deakin University · T3 2026 – Present
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-sec-emerald">
                    Co-Lead, Design, Development &amp; Integration Stream
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-charcoal/85">
                    <li>· Co-lead the stream that designs, builds and integrates the PT-GUI front end, a graphical wrapper for common penetration testing tools in the Deakin Detonator Toolkit.</li>
                    <li>· Diagnosed and fixed tool-integration bugs, including the MsfVenom required-fields validation issue, making payload generation reliable for end users.</li>
                    <li>· Coordinate task allocation, code reviews and integration across the team using Git and GitHub workflows.</li>
                  </ul>
                </div>
              </div>

              <div>
                <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-sec-emerald">
                  <Award className="h-3.5 w-3.5" />
                  Highlighted Projects
                </p>
                <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-charcoal/85">
                  <div className="rounded-xl border border-charcoal/10 bg-sand/45 p-3.5">
                    <p className="font-semibold text-charcoal">
                      EcoCypher – AI-Resistant CTF Platform <span className="font-mono font-normal text-muted">· Team project, Ongoing</span>
                    </p>
                    <p className="mt-1 text-muted">
                      Co-developing CTF challenges that resist automated AI solving via looping traps and time/credit-draining paths, plus a sustainability event site with an LLM-judged Shark-Tank pitch round.
                    </p>
                  </div>
                  <div className="rounded-xl border border-charcoal/10 bg-sand/45 p-3.5">
                    <p className="font-semibold text-charcoal">
                      OpulX + Jenkins CI/CD Security Pipeline <span className="font-mono font-normal text-muted">· SIT753, High Distinction</span>
                    </p>
                    <p className="mt-1 text-muted">
                      7-stage Jenkins pipeline (Build, Test, SonarQube, Trivy, Staging Deploy, Production Release, Prometheus) with fail gates preventing vulnerable builds from reaching production.
                    </p>
                  </div>
                  <div className="rounded-xl border border-charcoal/10 bg-sand/45 p-3.5">
                    <p className="font-semibold text-charcoal">
                      Preety Salon – Salon Booking &amp; E-commerce Platform <span className="font-mono font-normal text-muted">· Full-stack, React / Node.js / Express</span>
                    </p>
                    <p className="mt-1 text-muted">
                      Full-stack booking and online product store with an admin dashboard for bookings, services, and products over a Node.js/Express REST API.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Skills Table */}
          <div className="mt-8 border-t border-charcoal/10 pt-6">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-sec-emerald">
              <Shield className="h-3.5 w-3.5" />
              Technical Skills
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {TECHNICAL_SKILLS.map((skill) => (
                <div
                  key={skill.group}
                  className="rounded-2xl border border-charcoal/10 bg-sand/45 p-4"
                >
                  <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-sec-emerald">
                    <FileText className="h-3 w-3" />
                    {skill.group}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal/80">
                    {skill.items}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
