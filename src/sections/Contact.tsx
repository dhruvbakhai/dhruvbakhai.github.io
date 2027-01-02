import { useState } from 'react'
import { TextMorph } from '../components/text-morph'
import { contact } from '../content'
import { Heading } from '../Heading'
import { Ribbon } from '../Ribbon'

export function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    await navigator.clipboard.writeText(contact.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <footer className="night" id="contact">
      <Heading text="Have an AI full stack role in mind?" />
      <p className="summary">I’d be glad to hear about it. Call me or send an email.</p>

      <div className="links">
        <a className="button" href={`mailto:${contact.email}`}>{contact.email}</a>
        <a className="button plain" href={`tel:${contact.phone.replaceAll(' ', '')}`}>{contact.phone}</a>
      </div>

      <div className="profiles">
        <button onClick={copyEmail} aria-live="polite"><TextMorph>{copied ? 'Email copied' : 'Copy email'}</TextMorph></button>
        <a href={contact.linkedin}>
          <svg viewBox="0 0 24 24" width="22" aria-hidden="true">
            <path fill="currentColor" d="M3 0h18a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3Zm.6 9.2v11h3.6v-11H3.600Zm1.800-5.500a2.100 2.100 0 1 0 0 4.200 2.100 2.100 0 0 0 0-4.200ZM9.300 9.200v11h3.600v-5.900c0-1.600.6-2.400 1.900-2.400 1.200 0 1.800.8 1.800 2.400v5.900h3.600v-6.600c0-3-1.600-4.700-4.100-4.700-1.600 0-2.700.7-3.300 1.800V9.200H9.300Z" />
          </svg>
          LinkedIn
        </a>
        <a href={contact.github}>
          <svg viewBox="0 0 24 24" width="22" aria-hidden="true">
            <path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
          </svg>
          GitHub
        </a>
      </div>

      <Ribbon night />
      <p className="end"><span>Dhruv Bakhai</span> <span>Ahmedabad, Gujarat, India</span></p>
    </footer>
  )
}
