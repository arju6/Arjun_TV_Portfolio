import { ArrowDownToLine, Mail } from 'lucide-react'
import { FiGithub as Github, FiLinkedin as Linkedin } from 'react-icons/fi'
import { profile } from '../data/portfolio'

export function ExternalLink({ href, children, ...props }) {
  if (!href) return null
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
}

export function Socials() {
  return (
    <div className="socials">
      <ExternalLink href={profile.github} aria-label="GitHub">
        <Github />
      </ExternalLink>
      <ExternalLink href={profile.linkedin} aria-label="LinkedIn">
        <Linkedin />
      </ExternalLink>
      <a href={'mailto:' + profile.email} aria-label="Email Arjun"><Mail /></a>
    </div>
  )
}

const resume = import.meta.env.BASE_URL + 'resume.pdf'

export function DownloadResume() {
  return (
    <a className="button outline" href={resume} download="Arjun_TV_Resume.pdf" aria-label="Download résumé (PDF)">
      Résumé <ArrowDownToLine size={18} />
    </a>
  )
}
