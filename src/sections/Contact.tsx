import { useState } from 'react'
import { contact } from '../content'

const phoneLink = `tel:${contact.phone.replaceAll(' ', '')}`

export function Contact() {
  const [copied, setCopied] = useState('')

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(text)
      setTimeout(() => setCopied(''), 2000)
    } catch {
      // The text is on the page, so it can still be selected by hand.
    }
  }

  return (
    <footer className="band" id="contact">
      <div>
        <h2>Let’s work together</h2>
        <p className="summary">
          I’m looking for a full stack role where I can own features from the database to the screen. Call or write,
          whichever is easier.
        </p>
        <div className="links">
          <a className="button plain" href={contact.linkedin}>LinkedIn</a>
          <a className="button plain" href={contact.github}>GitHub</a>
        </div>
      </div>
      <dl>
        {[
          { name: 'Mobile', text: contact.phone, link: phoneLink },
          { name: 'Email', text: contact.email, link: `mailto:${contact.email}` },
        ].map((row) => (
          <div key={row.name}>
            <dt>{row.name}</dt>
            <dd>
              <a href={row.link}>{row.text}</a>
              <button onClick={() => copy(row.text)} aria-label={`Copy ${row.name.toLowerCase()}`}>
                {copied === row.text ? 'Copied' : 'Copy'}
              </button>
            </dd>
          </div>
        ))}
        <div>
          <dt>Location</dt>
          <dd>Ahmedabad, Gujarat, India</dd>
        </div>
      </dl>
    </footer>
  )
}
