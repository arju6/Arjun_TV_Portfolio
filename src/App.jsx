import { ArrowDown, ArrowDownRight, ArrowUp, BriefcaseBusiness, MapPin } from 'lucide-react'
import Navbar from './components/Navbar'
import ScrollEffects from './components/ScrollEffects'
import Portrait from './components/Portrait'
import SectionTitle from './components/SectionTitle'
import { DownloadResume, Socials } from './components/Links'
import Projects from './components/Projects'
import Chips from './components/Chips'
import Contact from './components/Contact'
import { profile, experience, skills } from './data/portfolio'

function Hero() {
  return (
    <section id="home" className="hero" tabIndex={-1}>
      <Portrait />
      <div className="intro">
        <h1><span className="hello">Hi, I’m</span> {profile.name}<span className="period" aria-hidden="true">.</span></h1>
        <p className="role">{profile.role}</p>
        <p className="intro-copy">{profile.summary}</p>
        <div className="actions">
          <a className="button dark" href="#projects">View Projects <ArrowDownRight size={19} /></a>
          <DownloadResume />
        </div>
        <div className="hero-meta">
          <Socials />
          <span className="location"><MapPin size={17} />{profile.location}</span>
        </div>
      </div>
      <a className="scroll-cue" href="#about">
        <span><ArrowDown size={17} /></span> Scroll to explore
      </a>
    </section>
  )
}

function About() {
  return (
    <section id="about" tabIndex={-1}>
      <SectionTitle eyebrow="About &amp; experience">A little about me</SectionTitle>
      <p className="bio">
        I’m based in Kerala, India, and graduated in 2026 with a B.Tech in Computer Science
        and Engineering. I work across the stack, from designing a book search interface
        in React to processing vehicle exhaust audio in Python.
      </p>
      <div className="panel experience">
        {experience.map(({ company, role, current }) => (
          <article key={company}>
            <BriefcaseBusiness />
            <div><h3>{role}</h3><p>{company}</p></div>
            {current && <span className="status">Current</span>}
          </article>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" tabIndex={-1}>
      <SectionTitle eyebrow="Skills">Tools &amp; technologies</SectionTitle>
      <div className="panel skills">
        {skills.map(({ title, items }) => (
          <article key={title}><h3>{title}</h3><Chips items={items} /></article>
        ))}
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#home">Skip navigation</a>
      <Navbar />
      <ScrollEffects />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#home">Back to top <ArrowUp size={16} /></a>
      </footer>
    </>
  )
}
