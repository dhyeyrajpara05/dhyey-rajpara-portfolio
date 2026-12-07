import { motion } from 'framer-motion';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'LISTEN',
    bg: 'bg-pastel-green',
    tag: 'DISCOVERY & THREAT MODEL',
    desc: "Understand the client's vision, goals, user flows, and security requirements before writing a single line of code.",
  },
  {
    number: '02',
    title: 'SKETCH',
    bg: 'bg-pastel-blue',
    tag: 'ARCHITECTURE & DIRECTION',
    desc: 'Explore ideas, design clean system boundaries, and develop the visual direction alongside resilient data structures.',
  },
  {
    number: '03',
    title: 'BUILD',
    bg: 'bg-pastel-pink',
    tag: 'HARDENED ENGINEERING',
    desc: 'Transform concepts into responsive, functional full-stack experiences with authentication, validation, and DevSecOps baked in.',
  },
  {
    number: '04',
    title: 'REFINE',
    bg: 'bg-pastel-beige',
    tag: 'AUDIT & DELIVERY',
    desc: 'Polish every interaction, run automated tests and security scans, optimize performance, and ship with confidence.',
  },
];

/**
 * Four horizontal pastel process cards with editorial typography and subtle security craft notes.
 */
export function HowIWorkSection() {
  return (
    <section id="process" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sec-emerald">
            03 // CRAFT &amp; METHODOLOGY
          </p>
          <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight text-charcoal sm:text-5xl">
            How I <span className="italic">Work</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Every build balances refined visual craft with security-first software engineering.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className={`flex flex-col justify-between rounded-3xl ${step.bg} border border-charcoal/10 p-6 transition-shadow duration-300 hover:shadow-card sm:p-7`}
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-charcoal/60">
                  <span>{step.number}</span>
                  <span>{step.tag.split(' ')[0]}</span>
                </div>
                <h3 className="mt-8 font-serif text-3xl font-semibold tracking-wide text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                  {step.desc}
                </p>
              </div>

              <div className="mt-8 border-t border-charcoal/10 pt-3 font-mono text-[10px] uppercase tracking-wider text-charcoal/60">
                {step.tag}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
