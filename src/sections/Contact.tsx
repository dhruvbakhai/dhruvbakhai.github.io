import { useState } from 'react'
import { contact } from '../content'

export function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // The address is on the page, so it can still be selected by hand.
    }
  }

  return (
    <footer className="band contact" id="contact">
      <h2>Let’s work together</h2>
      <p className="lead">I’m open to full stack roles.</p>
      <p className="email">{contact.email}</p>
      <div className="links">
        <a className="button" href={`mailto:${contact.email}`}>Email me</a>
        <button className="button plain" onClick={copyEmail}>{copied ? 'Copied' : 'Copy the address'}</button>
        <a className="button plain" href={contact.linkedin}>LinkedIn</a>
        <a className="button plain" href={contact.github}>GitHub</a>
      </div>
      <p className="small">Built with React, TypeScript and Three.js.</p>
    </footer>
  )
}
