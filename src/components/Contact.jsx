import { useEffect, useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { profile } from '../data/portfolio'

function ContactCard() {
  const mailto = 'mailto:' + profile.email
  const [copyStatus, setCopyStatus] = useState('idle')
  const copied = copyStatus === 'copied'

  useEffect(() => {
    if (copyStatus === 'idle') return
    const timer = setTimeout(() => setCopyStatus('idle'), 3500)
    return () => clearTimeout(timer)
  }, [copyStatus])

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  return (
    <div className="contact-card">
      <span className="availability">Available for opportunities</span>
      <h2>Let's work together.</h2>
      <p className="contact-intro">
        Have a project in mind or looking for a full-stack developer?
        I’m based in {profile.location}, and I’d love to hear from you.
      </p>
      <div className="email">
        <span>Email</span>
        <a href={mailto}>{profile.email}</a>
      </div>
      <div className="actions">
        <button type="button" className="button dark" onClick={copy} aria-label="Copy Email">
          {copied && <Check size={16} aria-hidden="true" />}
          {copied ? 'Copied' : 'Copy Email'}
        </button>
        <a className="button outline" href={mailto}>Send Email <ArrowUpRight size={16} /></a>
      </div>
      <span className="sr-only" role="status">{copied ? 'Email address copied.' : ''}</span>
      {copyStatus === 'error' && <p role="alert">Select the email to copy it manually.</p>}
    </div>
  )
}

export default function Contact() {
  return (
    <section id="contact" tabIndex={-1}>
      <ContactCard />
    </section>
  )
}
