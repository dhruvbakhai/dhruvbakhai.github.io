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
    <footer className="band" id="contact">
      <h2>Contact</h2>
      <p className="summary">I’m open to full stack roles.</p>
      <a className="email" href={`mailto:${contact.email}`}>{contact.email}</a>
      <div className="links">
        <button className="button" onClick={copyEmail}>{copied ? 'Copied' : 'Copy the address'}</button>
        <a className="button plain" href={contact.linkedin}>LinkedIn</a>
        <a className="button plain" href={contact.github}>GitHub</a>
      </div>
    </footer>
  )
}
