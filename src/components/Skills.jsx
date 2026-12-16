import { motion } from 'framer-motion'
import {
  Cloud,
  Code2,
  Database,
  FileCode2,
  GitBranch,
  LayoutTemplate,
  Palette,
  Server,
  Sparkles,
  Braces,
} from 'lucide-react'
import { profile, skillGroups } from '../data'
import { stagger } from '../lib/motion'
import SectionHeading from './SectionHeading'
import { GitHubIcon } from './icons'

const iconMap = {
  html: FileCode2,
  css: Palette,
  js: Braces,
  react: Code2,
  wordpress: LayoutTemplate,
  layout: LayoutTemplate,
  palette: Palette,
  php: FileCode2,
  database: Database,
  server: Server,
  git: GitBranch,
  github: GitHubIcon,
  code: Code2,
  sparkles: Sparkles,
  cloud: Cloud,
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative">
      <div className="pointer-events-none absolute inset-0 bg-bg-secondary/35" />
      <div className="container-max relative">
        <SectionHeading eyebrow="Skills" title="My Technical Skills" />

        <div className="grid gap-5 lg:grid-cols-2">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              {...stagger(groupIndex)}
              className="surface p-5 sm:p-6"
            >
              <div className="mb-5 flex items-center justify-between gap-3 border-b border-border pb-4">
                <h3 className="font-display text-lg font-semibold text-text">{group.title}</h3>
                <span className="text-[11px] tracking-wide text-muted uppercase">
                  {group.skills.length} tools
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {group.skills.map((skill) => {
                  const Icon = iconMap[skill.icon] ?? Code2
                  const className =
                    'group flex items-center gap-3 rounded-xl border border-border bg-bg-secondary/55 px-3.5 py-3 transition duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-bg-secondary'
                  const content = (
                    <>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent/12 text-accent-cyan transition group-hover:bg-accent/18">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <span className="text-sm font-medium text-text">{skill.name}</span>
                    </>
                  )

                  if (skill.icon === 'github') {
                    return (
                      <a
                        key={skill.name}
                        href={profile.socials.github}
                        target="_blank"
                        rel="noreferrer"
                        className={className}
                      >
                        {content}
                      </a>
                    )
                  }

                  return (
                    <div key={skill.name} className={className}>
                      {content}
                    </div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
