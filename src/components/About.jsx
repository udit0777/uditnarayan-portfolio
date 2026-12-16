import { motion } from 'framer-motion'
import { BriefcaseBusiness, Code2 } from 'lucide-react'
import { profile } from '../data'
import { fadeUp, stagger } from '../lib/motion'
import SectionHeading from './SectionHeading'

const cards = [
  {
    icon: BriefcaseBusiness,
    title: '2+ Years Experience',
    text: 'Building, maintaining, and shipping responsive websites in production environments.',
  },
  {
    icon: Code2,
    title: 'Frontend & WordPress Development',
    text: 'Clean interfaces with React.js and JavaScript, plus WordPress theme and plugin work.',
  },
]

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-max">
        <SectionHeading
          eyebrow="About"
          title="About Me"
          subtitle="Turning ideas into functional digital experiences."
        />

        <div className="grid items-start gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
          <motion.div {...fadeUp}>
            <p className="max-w-2xl text-[0.98rem] leading-relaxed text-muted sm:text-lg">
              {profile.about}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {cards.map((card, index) => {
                const Icon = card.icon
                return (
                  <motion.article
                    key={card.title}
                    {...stagger(index)}
                    className="surface surface-hover p-5"
                  >
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/12 text-accent-cyan">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-text">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{card.text}</p>
                  </motion.article>
                )
              })}
            </div>
          </motion.div>

          <motion.aside
            {...stagger(1, 0.08)}
            className="surface relative overflow-hidden p-6 sm:p-7"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgb(59_130_246_/_0.18),transparent_46%)]" />
            <div className="relative">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-accent-cyan uppercase">
                Profile snapshot
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-text">
                {profile.name}
              </h3>
              <p className="mt-2 text-sm text-muted">{profile.title}</p>

              <dl className="mt-7 space-y-3.5 border-t border-border pt-6">
                {[
                  ['Experience', `${profile.experienceYears} Years`],
                  ['Location', profile.location],
                  ['Focus', 'React & WordPress'],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-start justify-between gap-4">
                    <dt className="text-sm text-muted">{label}</dt>
                    <dd className="text-right text-sm font-medium text-text">{value}</dd>
                  </div>
                ))}
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-sm text-muted">Email</dt>
                  <dd className="truncate text-right text-sm font-medium">
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-accent-cyan transition hover:text-accent"
                    >
                      {profile.email}
                    </a>
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-sm text-muted">GitHub</dt>
                  <dd className="truncate text-right text-sm font-medium">
                    <a
                      href={profile.socials.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent-cyan transition hover:text-accent"
                    >
                      github.com/udit0777
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-7 rounded-xl border border-dashed border-border bg-bg-secondary/70 p-4 font-mono text-[11px] leading-6 text-muted sm:text-xs">
                <p className="text-accent-cyan">
                  const goal = &apos;ship clean, usable interfaces&apos;;
                </p>
                <p>return build(experience, craft, consistency);</p>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
