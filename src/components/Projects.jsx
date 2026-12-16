import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { projects } from '../data'
import { stagger } from '../lib/motion'
import SectionHeading from './SectionHeading'
import { GitHubIcon } from './icons'

function ProjectAction({ href, label, icon: Icon }) {
  if (!href) {
    return (
      <span
        className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-border bg-bg-secondary/40 px-3 py-2 text-xs font-medium text-muted"
        title="Placeholder — add your URL in src/data.js"
        aria-disabled="true"
      >
        <Icon size={14} aria-hidden="true" />
        {label}
        <span className="rounded bg-bg px-1.5 py-0.5 text-[10px] tracking-wide text-muted uppercase">
          Soon
        </span>
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-medium text-text transition hover:border-accent/40 hover:text-accent-cyan"
    >
      <Icon size={14} aria-hidden="true" />
      {label}
    </a>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <div className="container-max">
        <SectionHeading
          eyebrow="Projects"
          title="Featured Projects"
          subtitle="Some of the work I've built and contributed to."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              {...stagger(index, 0.07)}
              className="surface surface-hover group overflow-hidden"
            >
              <div className="relative overflow-hidden border-b border-border bg-bg-secondary">
                <img
                  src={project.image}
                  alt={`${project.title} placeholder preview`}
                  loading="lazy"
                  decoding="async"
                  width={1280}
                  height={800}
                  className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.025]"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-card/40 via-transparent to-transparent opacity-80" />
                <span className="absolute top-3 left-3 rounded-full border border-border bg-bg/80 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-muted uppercase backdrop-blur">
                  Placeholder
                </span>
              </div>

              <div className="flex h-full flex-col p-5 sm:p-6">
                <h3 className="font-display text-xl font-semibold tracking-tight text-text">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-5">
                  <ProjectAction href={project.liveUrl} label="Live Demo" icon={ExternalLink} />
                  <ProjectAction
                    href={project.githubUrl}
                    label="GitHub Repository"
                    icon={GitHubIcon}
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
