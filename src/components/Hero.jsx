import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { profile } from '../data'
import { heroItem } from '../lib/motion'
import HeroVisual from './HeroVisual'
import { GitHubIcon, LinkedInIcon } from './icons'

function SocialLink({ href, label, children }) {
  if (!href) {
    return (
      <span
        title={`${label} link coming soon — add your URL in src/data.js`}
        className="icon-btn"
        aria-label={`${label} unavailable`}
        aria-disabled="true"
      >
        {children}
      </span>
    )
  }

  return (
    <a
      href={href}
      target={href.startsWith('mailto:') ? undefined : '_blank'}
      rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
      aria-label={label}
      className="icon-btn"
    >
      {children}
    </a>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      className="section-pad relative overflow-hidden pt-28 sm:pt-32 lg:flex lg:min-h-svh lg:items-center lg:pt-28 lg:pb-24"
    >
      <div className="pointer-events-none absolute top-20 right-0 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 left-0 h-56 w-56 rounded-full bg-accent-cyan/5 blur-3xl" />

      <div className="container-max grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 xl:gap-20">
        <div className="relative z-10">
          <motion.div
            {...heroItem(0)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-accent-cyan uppercase"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for opportunities
          </motion.div>

          <motion.h1
            {...heroItem(0.08)}
            className="font-display text-[2.35rem] leading-[1.08] font-bold tracking-tight text-text sm:text-5xl lg:text-[3.5rem]"
          >
            Hi, I&apos;m{' '}
            <span className="text-gradient">Udit Narayan Sahoo.</span>
          </motion.h1>

          <motion.p
            {...heroItem(0.16)}
            className="mt-5 font-display text-lg font-medium text-text/90 sm:text-xl lg:text-[1.35rem]"
          >
            {profile.heroTitle}
          </motion.p>

          <motion.p
            {...heroItem(0.24)}
            className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-muted sm:text-lg"
          >
            {profile.intro}
          </motion.p>

          <motion.div {...heroItem(0.32)} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View My Projects
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href={profile.resumeFile} download className="btn-secondary">
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>
          </motion.div>

          <motion.div {...heroItem(0.4)} className="mt-8 flex items-center gap-3">
            <p className="mr-1 text-xs tracking-wide text-muted uppercase">Connect</p>
            <SocialLink href={profile.socials.github} label="GitHub">
              <GitHubIcon size={18} />
            </SocialLink>
            <SocialLink href={profile.socials.linkedin} label="LinkedIn">
              <LinkedInIcon size={18} />
            </SocialLink>
            <SocialLink href={`mailto:${profile.email}`} label="Email">
              <Mail size={18} />
            </SocialLink>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  )
}
