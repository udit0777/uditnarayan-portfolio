import { motion } from 'framer-motion'
import { experience } from '../data'
import { fadeUp, stagger } from '../lib/motion'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative">
      <div className="pointer-events-none absolute inset-0 bg-bg-secondary/35" />
      <div className="container-max relative">
        <SectionHeading eyebrow="Experience" title="Professional Experience" />

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute top-3 bottom-3 left-[11px] w-px bg-linear-to-b from-accent via-accent/35 to-transparent sm:left-[15px]" />

          <motion.article {...fadeUp} className="relative pl-10 sm:pl-12">
            <span className="absolute top-3 left-0 flex h-6 w-6 items-center justify-center rounded-full border-2 border-accent bg-bg shadow-[0_0_0_4px_rgb(8_13_24)] sm:h-8 sm:w-8">
              <span className="h-2 w-2 rounded-full bg-accent-cyan sm:h-2.5 sm:w-2.5" />
            </span>

            <div className="surface p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-text">
                    {experience.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-accent-cyan sm:text-base">
                    {experience.company}
                  </p>
                </div>
                <span className="rounded-full border border-border bg-bg-secondary px-3 py-1 text-[11px] font-semibold tracking-wide text-muted uppercase">
                  {experience.period}
                </span>
              </div>

              <ul className="mt-6 space-y-3.5">
                {experience.responsibilities.map((item, index) => (
                  <motion.li
                    key={item}
                    {...stagger(index, 0.04)}
                    className="flex gap-3 text-sm leading-relaxed text-muted sm:text-[0.97rem]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
