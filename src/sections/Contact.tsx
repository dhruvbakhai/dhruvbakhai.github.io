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
      <svg className="kite" viewBox="0 0 200 330" aria-hidden="true">
        <path d="M100 0 200 100H0z" fill="#ee2f74" />
        <path d="M0 100h200L100 200z" fill="#fffaf0" />
        <path d="M100 200l20 26H80z" fill="#ee2f74" />
        <path d="M100 100C95 200 130 250 96 330" fill="none" stroke="#0c2a1c" strokeWidth="1.5" />
      </svg>
      <p className="hello" lang="gu">કેમ છો?</p>
      <h2>Hiring? Let’s talk.</h2>
      <p className="lead">I’m open to frontend and full stack roles.</p>
      <p className="email">{contact.email}</p>
      <div className="links">
        <a className="button" href={`mailto:${contact.email}`}>Write to me</a>
        <button className="button plain" onClick={copyEmail}>{copied ? 'Copied' : 'Copy the address'}</button>
        <a className="button plain" href={contact.linkedin}>LinkedIn</a>
        <a className="button plain" href={contact.github}>GitHub</a>
      </div>
      <p className="small">Built with React and Three.js. Every building, kite and rickshaw here is drawn with code.</p>
    </footer>
  )
}
