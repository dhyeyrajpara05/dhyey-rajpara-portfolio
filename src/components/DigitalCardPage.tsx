import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  FileText,
  Github,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { socialLinks } from '../data/portfolio';

function downloadVCard() {
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Rajpara;Dhyey;;;',
    'FN:Dhyey Rajpara',
    'TITLE:Software Developer & Cyber Security Engineer',
    'ORG:Deakin University · Hardhat Enterprises (PT-GUI Co-Lead)',
    'TEL;TYPE=CELL:+917990716578',
    'EMAIL;TYPE=INTERNET:rajpara2005@gmail.com',
    'URL:https://github.com/dhyeyrajpara05',
    'ADR;TYPE=HOME:;;Surat;Gujarat;;India',
    'END:VCARD',
  ].join('\n');

  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Dhyey_Rajpara.vcf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Mobile-first Digital ID Card page opened when scanning the contact QR code (?card=1).
 */
export function DigitalCardPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-ivory px-4 py-8 text-charcoal sm:py-12">
      <div className="mx-auto max-w-sm">
        <button
          type="button"
          onClick={onBack}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-[#FCFBF8] px-4 py-2 font-mono text-xs text-charcoal transition hover:border-charcoal"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Full Portfolio
        </button>

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="editorial-card overflow-hidden p-6"
        >
          {/* Card Header */}
          <div className="flex items-center justify-between border-b border-charcoal/10 pb-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              ID // DR-2026-SEC
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-pastel-green px-2.5 py-0.5 font-mono text-[10px] font-medium text-sec-emerald">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sec-emerald" />
              VERIFIED
            </span>
          </div>

          {/* Portrait & Identity */}
          <div className="mt-5 rounded-2xl border border-charcoal/10 bg-gradient-to-br from-pastel-beige via-ivory to-pastel-blue p-5 text-center">
            <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-2xl border border-charcoal/15 bg-charcoal shadow-card">
              <img
                src="./avatar.jpg"
                alt="Dhyey Rajpara"
                className="h-full w-full object-cover object-top"
              />
              <span className="absolute bottom-1.5 right-1.5 grid h-6 w-6 place-items-center rounded-full border border-ivory bg-sec-emerald text-ivory">
                <ShieldCheck className="h-3.5 w-3.5" />
              </span>
            </div>

            <p className="mt-4 font-script text-4xl leading-none text-charcoal">
              Dhyey Rajpara
            </p>
            <p className="mt-1.5 text-xs font-semibold text-charcoal/85">
              Software Developer &amp; Cyber Security
            </p>
            <p className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] text-muted">
              <MapPin className="h-3 w-3 text-sec-emerald" />
              Deakin University · GIFT City / Surat
            </p>
          </div>

          {/* Quick Role Highlights */}
          <div className="mt-4 space-y-2 rounded-2xl border border-charcoal/10 bg-sand/50 p-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase text-muted">Degree</span>
              <span className="font-medium text-charcoal text-right">Master of Cyber Security</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase text-muted">Role</span>
              <span className="font-medium text-charcoal text-right">PT-GUI Co-Lead · Hardhat</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase text-muted">Flagship</span>
              <span className="font-medium text-sec-emerald text-right">EcoCypher &amp; CTF-CORE</span>
            </div>
          </div>

          {/* Primary Mobile Actions */}
          <div className="mt-5 space-y-2.5">
            <button
              type="button"
              onClick={downloadVCard}
              className="btn-editorial w-full justify-center"
            >
              <Download className="h-4 w-4" />
              Save Contact (.vcf)
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="tel:+917990716578"
                className="btn-editorial-outline w-full justify-center px-3 py-2.5 text-xs"
              >
                <Phone className="h-3.5 w-3.5" />
                Call
              </a>
              <a
                href={socialLinks.email}
                className="btn-editorial-outline w-full justify-center px-3 py-2.5 text-xs"
              >
                <Mail className="h-3.5 w-3.5" />
                Email
              </a>
            </div>

            <a
              href="./Dhyey_Rajpara_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-editorial-outline w-full justify-center py-2.5 text-xs"
            >
              <FileText className="h-3.5 w-3.5" />
              View Resume (PDF)
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="btn-editorial-outline w-full justify-center px-3 py-2.5 text-xs"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-editorial-outline w-full justify-center px-3 py-2.5 text-xs"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Footer Strip */}
          <div className="mt-5 flex items-center justify-between rounded-xl bg-sand/85 px-3.5 py-2 font-mono text-[10px] text-muted">
            <span>rajpara2005@gmail.com</span>
            <span className="inline-flex items-center gap-1 text-sec-emerald">
              <Lock className="h-3 w-3" />
              TLS 1.3
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
