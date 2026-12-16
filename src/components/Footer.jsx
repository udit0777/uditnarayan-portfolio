import { Mail } from 'lucide-react'
import { navLinks, profile } from '../data'
import { GitHubIcon, LinkedInIcon } from './icons'

function Social({ href, label, children }) {
  if (!href) {
    return (
      <span
        className="icon-btn !h-10 !w-10"
        title={`${label} coming soon`}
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
      className="icon-btn !h-10 !w-10"
    >
      {children}
    </a>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-bg-secondary/50">
      <div className="container-max px-5 py-12 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr_0.8fr]">
          <div>
            <p className="font-display text-xl font-bold tracking-tight text-text">{profile.brand}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              Front-End & WordPress Developer crafting responsive, recruiter-ready web experiences.
            </p>
            <div className="mt-5 flex gap-2">
              <Social href={profile.socials.github} label="GitHub">
                <GitHubIcon size={16} />
              </Social>
              <Social href={profile.socials.linkedin} label="LinkedIn">
                <LinkedInIcon size={16} />
              </Social>
              <Social href={`mailto:${profile.email}`} label="Email">
                <Mail size={16} />
              </Social>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-text">Navigation</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-muted transition hover:text-accent-cyan"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-text">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>
                <a href={`mailto:${profile.email}`} className="transition hover:text-accent-cyan">
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-accent-cyan"
                >
                  github.com/udit0777
                </a>
              </li>
              <li>{profile.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="text-xs tracking-wide uppercase">Built with React + Vite</p>
        </div>
      </div>
    </footer>
  )
}
