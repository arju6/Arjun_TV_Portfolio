import { useState, useEffect } from 'react'
import {
  ArrowDownToLine, ArrowRight, Github, Linkedin, Mail, MapPin, Phone,
  Code2, BriefcaseBusiness, GraduationCap, UserRound, ExternalLink, Send,
  Database, Monitor, Layers, Brain, Wrench, Sparkles, Award, X, Eye,
  Check, Copy, RotateCcw
} from 'lucide-react'
import Navbar from './components/Navbar'
import SectionTitle from './components/SectionTitle'
import { profile, skills, education, experience, projects, certificates } from './data/portfolio'
import api from './services/api'
import resumePdf from './assets/resume.pdf'
import profilePic from './assets/profile.jpg'
import { downloadFile } from './utils/download'

function Hero({ onOpenResumeModal }) {
  const [downloading, setDownloading] = useState(false)

  const handleDownload = async (e) => {
    e.preventDefault()
    if (downloading) return
    setDownloading(true)
    try {
      await downloadFile(
        resumePdf,
        'Arjun_TV_Resume.pdf',
        `${import.meta.env.BASE_URL}resume.pdf`
      )
    } finally {
      setTimeout(() => setDownloading(false), 1000)
    }
  }

  return (
    <section id="home" className="hero section-wrap">
      <div className="hero-copy">
        <span className="eyebrow-pill">WELCOME TO MY PORTFOLIO</span>
        <h1>Hi, I’m<br /><span>Arjun T V</span></h1>
        <p className="hero-subtitle">A passionate <strong>Computer Science Graduate</strong> exploring boundaries of minimal design and robust engineering.</p>
        <div className="hero-actions">
          <a className="button button-light" href="#projects">View Projects <ArrowRight size={19} /></a>
          <a
            className="button button-outline"
            href={resumePdf}
            download="Arjun_TV_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleDownload}
            aria-label="Download Resume"
          >
            {downloading ? 'Downloading…' : 'Download Resume'} <ArrowDownToLine size={18} />
          </a>
          <button
            type="button"
            className="button button-outline"
            onClick={onOpenResumeModal}
            aria-label="Preview Resume"
            title="Preview resume on screen"
          >
            <Eye size={18} /> Preview
          </button>
        </div>
        <div className="social-links">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="portrait-ring"><img src={profilePic} alt="Portrait of Arjun T V" /></div>
      </div>
    </section>
  )
}

function About({ onOpenResumeModal }) {
  const icons = [Monitor, Layers, Database, Code2, Wrench, Brain]
  return (
    <section id="about" className="section-wrap section-block">
      <SectionTitle eyebrow="A LITTLE ABOUT ME">About Me</SectionTitle>
      <div className="about-layout">
        <div className="about-copy">
          <p>{profile.summary} I enjoy learning new tools, solving practical problems and turning ideas into useful digital experiences.</p>
          <div className="about-facts">
            <div><UserRound /><span>Name</span><strong>{profile.name}</strong></div>
            <div><MapPin /><span>Location</span><strong>{profile.location}</strong></div>
            <div><Mail /><span>Email</span><strong>{profile.email}</strong></div>
            <div><Linkedin /><span>LinkedIn</span><a href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\/?/, '').replace(/\/$/, '') || 'LinkedIn'}</a></div>
            <div><Github /><span>GitHub</span><a href={profile.github} target="_blank" rel="noreferrer">{profile.github.replace(/^https?:\/\/(www\.)?github\.com\/?/, '').replace(/\/$/, '') || 'GitHub'}</a></div>
          </div>
          <div className="about-actions" style={{ marginTop: '22px', display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="button button-outline"
              style={{ minHeight: '44px', padding: '0 20px', fontSize: '13px' }}
              onClick={() => downloadFile(resumePdf, 'Arjun_TV_Resume.pdf', `${import.meta.env.BASE_URL}resume.pdf`)}
            >
              <ArrowDownToLine size={16} /> Download Resume
            </button>
            <button
              type="button"
              className="button button-outline"
              style={{ minHeight: '44px', padding: '0 18px', fontSize: '13px' }}
              onClick={onOpenResumeModal}
            >
              <Eye size={16} /> Preview Resume
            </button>
          </div>
        </div>
        <div className="skills-area">
          <h3>My Skills</h3>
          <div className="skills-grid">
            {skills.map((skill, i) => {
              const Icon = icons[i] || Sparkles
              return <article className="skill-card" key={skill.title}><Icon /><h4>{skill.title}</h4><p>{skill.items}</p></article>
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function Qualifications() {
  return (
    <section id="qualifications" className="section-wrap section-block">
      <SectionTitle eyebrow="MY JOURNEY">Qualifications</SectionTitle>
      <div className="qualification-columns">
        <div>
          <h3 className="subsection-title"><GraduationCap /> Education</h3>
          <div className="timeline">
            {education.map(item => <article className="timeline-item" key={item.title}>
              <div className="timeline-top"><h4>{item.title}</h4><span>{item.period}</span></div>
              <p>{item.place}</p><small>{item.detail}</small>
            </article>)}
          </div>
        </div>
        <div>
          <h3 className="subsection-title"><BriefcaseBusiness /> Experience</h3>
          <div className="timeline">
            {experience.map(item => <article className="timeline-item" key={item.title}>
              <div className="timeline-top"><h4>{item.title}</h4><span>{item.period}</span></div>
              <p>{item.place}</p><small>{item.detail}</small>
            </article>)}
          </div>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const icons = [BriefcaseBusiness, Code2, UserRound]
  return (
    <section id="projects" className="section-wrap section-block">
      <SectionTitle eyebrow="WHAT I’VE BEEN BUILDING">Featured Projects</SectionTitle>
      <div className="projects-grid">
        {projects.map((project, i) => {
          const Icon = icons[i] || Code2
          return <article className="project-card" key={project.title}>
            <Icon className="project-icon" />
            <h3>{project.title}</h3>
            <span className="project-subtitle">{project.subtitle}</span>
            <p>{project.description}</p>
            <div className="tag-list">{project.tags.map(tag => <span key={tag}>#{tag.replaceAll(' ', '')}</span>)}</div>
          </article>
        })}
      </div>
    </section>
  )
}

function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null)

  const getCertUrl = (path) => {
    if (!path) return null
    if (path.startsWith('http://') || path.startsWith('https://')) return path
    const clean = path.startsWith('/') ? path.slice(1) : path
    return `${import.meta.env.BASE_URL}${clean}`
  }

  useEffect(() => {
    if (!selectedCert) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null)
    }
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedCert])

  const certUrl = selectedCert?.file ? getCertUrl(selectedCert.file) : null

  return (
    <section id="certificates" className="section-wrap section-block">
      <div className="section-title-row">
        <SectionTitle eyebrow="LEARNING & MILESTONES">Certificates</SectionTitle>
        <span className="muted-note">{certificates.length} credentials</span>
      </div>
      <div className="cert-grid">
        {certificates.map((cert) => (
          <article
            className="cert-card"
            key={cert.title}
            onClick={() => setSelectedCert(cert)}
            tabIndex={0}
            role="button"
            aria-label={`View certificate for ${cert.title}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setSelectedCert(cert)
              }
            }}
          >
            <div className="cert-preview">
              <div className="cert-mark"><Sparkles /></div>
              <span>CERTIFICATE</span>
              <small>ARJUN T V</small>
            </div>
            <div className="cert-info">
              <h3>{cert.title}</h3>
              <p>{cert.issuer}</p>
              <small>{cert.date}</small>
              <div className="cert-card-action">
                {cert.file ? (
                  <span className="cert-link-text">
                    View certificate <ExternalLink size={14} />
                  </span>
                ) : (
                  <span className="muted-note">Credential details</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedCert && (
        <div
          className="cert-modal-backdrop"
          onClick={() => setSelectedCert(null)}
          aria-modal="true"
          role="dialog"
        >
          <div className="cert-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="cert-modal-header">
              <div className="cert-modal-title">
                <h3>{selectedCert.title}</h3>
                <p>{selectedCert.issuer} · {selectedCert.date}</p>
              </div>
              <div className="cert-modal-actions">
                {certUrl && (
                  <>
                    <a
                      className="button button-outline cert-action-btn"
                      href={certUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink size={15} /> New Tab
                    </a>
                    <button
                      type="button"
                      className="button button-light cert-action-btn"
                      onClick={() => downloadFile(certUrl, `${selectedCert.title.replace(/[^a-zA-Z0-9_-]/g, '_')}.pdf`)}
                    >
                      <ArrowDownToLine size={15} /> Download
                    </button>
                  </>
                )}
                <button
                  className="cert-close-btn"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="cert-modal-body">
              {certUrl ? (
                <object
                  data={`${certUrl}#view=FitH`}
                  type="application/pdf"
                  className="cert-iframe"
                >
                  <iframe
                    src={certUrl}
                    title={selectedCert.title}
                    className="cert-iframe"
                  />
                </object>
              ) : (
                <div className="cert-modal-placeholder">
                  <Award size={48} />
                  <h4>{selectedCert.title}</h4>
                  <p>Issued by <strong>{selectedCert.issuer}</strong></p>
                  <small>Completion: {selectedCert.date}</small>
                  <span className="credential-badge">
                    Verified Credential · Physical document file pending upload
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submittedData, setSubmittedData] = useState(null)
  const [sending, setSending] = useState(false)
  const [copied, setCopied] = useState(false)

  const update = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async e => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return

    setSending(true)
    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()

    const subject = `Portfolio Inquiry from ${name}`
    const body = `Hi Arjun,\n\n${message}\n\n---\nSender: ${name}\nEmail: ${email}`

    // Attempt background persistence to backend if running, without failing frontend UX
    try {
      await api.post('/contact', form).catch(() => null)
    } catch {
      // Backend optional for frontend-only mode
    }

    // Launch mail client via mailto
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailtoUrl

    setSubmittedData({
      name,
      email,
      message,
      subject,
      body,
    })
    setForm({ name: '', email: '', message: '' })
    setSending(false)
  }

  const handleCopy = () => {
    if (!submittedData) return
    const textToCopy = `To: ${profile.email}\nSubject: ${submittedData.subject}\n\n${submittedData.body}`
    navigator.clipboard.writeText(textToCopy)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const gmailComposeUrl = submittedData
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(submittedData.subject)}&body=${encodeURIComponent(submittedData.body)}`
    : ''

  return (
    <section id="contact" className="section-wrap section-block contact-section">
      <div className="contact-copy">
        <SectionTitle eyebrow="LET’S CONNECT">Get In Touch</SectionTitle>
        <p>Have a project in mind or just want to say hello? Feel free to reach out directly.</p>
        <a href={`mailto:${profile.email}`}><Mail />{profile.email}</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin />{profile.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</a>
        <a href={profile.github} target="_blank" rel="noreferrer"><Github />{profile.github.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</a>
        <span><MapPin />{profile.location}</span>
      </div>

      {submittedData ? (
        <div className="contact-success-card">
          <div className="success-header">
            <span className="success-badge"><Check size={16} /> Message Draft Prepared!</span>
            <h3>Thank you, {submittedData.name}!</h3>
            <p>Your default email application was triggered to send your message to <strong>{profile.email}</strong>.</p>
          </div>

          <div className="submitted-preview">
            <div className="preview-row"><span>To:</span><strong>{profile.email}</strong></div>
            <div className="preview-row"><span>Subject:</span><strong>{submittedData.subject}</strong></div>
            <div className="preview-msg">{submittedData.message}</div>
          </div>

          <div className="success-actions">
            <a
              className="button button-light"
              href={gmailComposeUrl}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={16} /> Open in Gmail
            </a>
            <button
              type="button"
              className="button button-outline"
              onClick={handleCopy}
            >
              {copied ? <><Check size={16} /> Copied!</> : <><Copy size={16} /> Copy Details</>}
            </button>
            <button
              type="button"
              className="button button-outline"
              onClick={() => setSubmittedData(null)}
              title="Send another message"
            >
              <RotateCcw size={16} /> New Message
            </button>
          </div>
        </div>
      ) : (
        <form className="contact-form" onSubmit={submit}>
          <input name="name" value={form.name} onChange={update} placeholder="Your Name" required />
          <input name="email" type="email" value={form.email} onChange={update} placeholder="Your Email" required />
          <textarea name="message" value={form.message} onChange={update} placeholder="Your Message" rows="5" required />
          <button className="button button-light" disabled={sending}>
            {sending ? 'Preparing…' : 'Send Message'} <Send size={16} />
          </button>
          <small className="form-hint">
            Direct client-side sending via your email app or Gmail web compose.
          </small>
        </form>
      )}
    </section>
  )
}

function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="cert-modal-backdrop"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
      aria-label="Resume Preview Modal"
    >
      <div className="cert-modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="cert-modal-header">
          <div className="cert-modal-title">
            <h3>Arjun T V — Resume</h3>
            <p>Computer Science Graduate · MERN Stack Developer</p>
          </div>
          <div className="cert-modal-actions">
            <a
              className="button button-outline cert-action-btn"
              href={resumePdf}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={15} /> New Tab
            </a>
            <button
              type="button"
              className="button button-light cert-action-btn"
              onClick={() => downloadFile(resumePdf, 'Arjun_TV_Resume.pdf', `${import.meta.env.BASE_URL}resume.pdf`)}
            >
              <ArrowDownToLine size={15} /> Download
            </button>
            <button
              type="button"
              className="cert-close-btn"
              onClick={onClose}
              aria-label="Close resume preview"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="cert-modal-body">
          <object
            data={`${resumePdf}#view=FitH`}
            type="application/pdf"
            className="cert-iframe"
          >
            <iframe
              src={resumePdf}
              title="Arjun T V Resume Preview"
              className="cert-iframe"
            />
          </object>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false)

  return (
    <>
      <Navbar />
      <main>
        <Hero onOpenResumeModal={() => setResumeOpen(true)} />
        <About onOpenResumeModal={() => setResumeOpen(true)} />
        <Qualifications />
        <Projects />
        <Certificates />
        <Contact />
      </main>
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      <footer className="footer">
        <span>© {new Date().getFullYear()} Arjun T V</span>
        <span>Designed with simplicity.</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  )
}
