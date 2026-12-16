import { motion, useReducedMotion } from 'framer-motion'

const badges = [
  { label: 'React', x: '4%', y: '14%', delay: 0.15 },
  { label: 'JavaScript', x: '70%', y: '10%', delay: 0.28 },
  { label: 'WordPress', x: '72%', y: '62%', delay: 0.4 },
  { label: 'HTML', x: '6%', y: '66%', delay: 0.52 },
  { label: 'CSS', x: '40%', y: '78%', delay: 0.64 },
]

export default function HeroVisual() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative mx-auto w-full max-w-[28rem] lg:max-w-none">
      <div className="absolute -inset-3 rounded-[2rem] bg-linear-to-br from-accent/20 via-transparent to-accent-cyan/15 blur-2xl" />

      <div className="relative overflow-hidden rounded-[1.6rem] border border-border bg-card shadow-[0_30px_80px_rgb(0_0_0_/_0.45)]">
        <div className="flex items-center gap-2 border-b border-border bg-bg-secondary/90 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
          <span className="ml-3 rounded-md bg-bg px-3 py-1 font-mono text-[10px] text-muted sm:text-[11px]">
            developer.workspace
          </span>
        </div>

        <div className="relative min-h-[22rem] bg-[radial-gradient(circle_at_30%_20%,rgb(59_130_246_/_0.18),transparent_42%),radial-gradient(circle_at_85%_80%,rgb(56_189_248_/_0.1),transparent_40%)] p-5 sm:min-h-[24rem] sm:p-6">
          <div className="rounded-xl border border-border/80 bg-bg-secondary/85 p-4 font-mono text-[11px] leading-6 text-muted sm:p-5 sm:text-xs sm:leading-7">
            <p className="text-accent-cyan">// portfolio.config</p>
            <p>
              <span className="text-accent">const</span> developer = {'{'}
            </p>
            <p className="pl-4">
              name: <span className="text-sky-300">&apos;Udit Narayan Sahoo&apos;</span>,
            </p>
            <p className="pl-4">
              stack: [<span className="text-sky-300">&apos;React&apos;</span>,{' '}
              <span className="text-sky-300">&apos;WordPress&apos;</span>],
            </p>
            <p className="pl-4">
              focus: <span className="text-sky-300">&apos;Responsive UI&apos;</span>,
            </p>
            <p className="pl-4">
              available: <span className="text-emerald-400">true</span>,
            </p>
            <p>{'}'}</p>
            <p className="mt-3">
              <span className="text-accent">export default</span> developer
            </p>
          </div>

          <motion.div
            className="absolute top-[46%] left-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/35 bg-accent/10 sm:h-28 sm:w-28"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={reduceMotion ? undefined : { duration: 28, repeat: Infinity, ease: 'linear' }}
            aria-hidden="true"
          />
          <motion.div
            className="absolute top-[46%] left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-accent-cyan/45 bg-bg/80 font-display text-lg font-bold text-accent-cyan shadow-lg backdrop-blur sm:h-16 sm:w-16 sm:text-xl"
            animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
            transition={
              reduceMotion ? undefined : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
            }
            aria-hidden="true"
          >
            {'</>'}
          </motion.div>

          {badges.map((badge) => (
            <motion.span
              key={badge.label}
              className="absolute rounded-full border border-border bg-bg/85 px-3 py-1.5 text-[11px] font-semibold text-text shadow-lg backdrop-blur-md sm:text-xs"
              style={{ left: badge.x, top: badge.y }}
              initial={{ opacity: 0, y: 10 }}
              animate={
                reduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 1, y: [0, -5, 0] }
              }
              transition={
                reduceMotion
                  ? { delay: badge.delay, duration: 0.4 }
                  : {
                      opacity: { delay: badge.delay, duration: 0.45 },
                      y: {
                        delay: badge.delay,
                        duration: 3.6 + badge.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                    }
              }
            >
              {badge.label}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  )
}
