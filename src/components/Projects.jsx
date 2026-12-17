import { useState } from 'react'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import { FiGithub as Github } from 'react-icons/fi'
import { projects } from '../data/portfolio'
import SectionTitle from './SectionTitle'
import Chips from './Chips'
import { ExternalLink } from './Links'

function Project({ project, expanded, onToggle }) {
  const { id, title, summary, description, status, stack, image, alt, demo, source } = project
  const url = import.meta.env.BASE_URL + 'projects/' + image
  return (
    <article className="panel project">
      <h3>
        <button id={id} aria-expanded={expanded} aria-controls={id + '-details'} onClick={onToggle}>
          <img className="thumbnail" src={url} alt="" loading="lazy" />
          <span>
            {title}
            <span className="summary">{summary}</span>
            {status && <span className="status">{status}</span>}
          </span>
          <span className="expand">{expanded ? <Minus /> : <Plus />}</span>
        </button>
      </h3>
      <div id={id + '-details'} role="region" aria-labelledby={id} hidden={!expanded} className="details">
        <img className="screenshot" src={url} width={project.width} height={project.height} alt={alt} loading="lazy" />
        <p>{description}</p>
        <Chips items={stack} />
        {(demo || source) && (
          <div className="actions">
            <ExternalLink className="button dark" href={demo}>Live demo <ArrowUpRight size={17} /></ExternalLink>
            <ExternalLink className="button outline" href={source}><Github size={17} /> Frontend source</ExternalLink>
          </div>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  const [expanded, setExpanded] = useState(projects[0].id)
  return (
    <section id="projects" tabIndex={-1}>
      <SectionTitle eyebrow="Projects">Selected work</SectionTitle>
      {projects.map(project => (
        <Project key={project.id} project={project} expanded={expanded === project.id}
          onToggle={event => {
            // Keep the trigger in view when an earlier, taller panel closes.
            const trigger = event.currentTarget
            setExpanded(expanded === project.id ? null : project.id)
            requestAnimationFrame(() => trigger.scrollIntoView({ block: 'nearest' }))
          }} />
      ))}
    </section>
  )
}
