import { motion } from 'framer-motion'
import { fadeUp } from '../lib/motion'

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <motion.div
      {...fadeUp}
      className={`mb-10 max-w-2xl md:mb-12 ${align === 'center' ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow ? (
        <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-accent uppercase">
          <span className="h-px w-5 bg-accent/70" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-[1.85rem] leading-[1.15] font-semibold tracking-tight text-text sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-muted sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  )
}
