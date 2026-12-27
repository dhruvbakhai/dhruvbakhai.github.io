import { contact } from '../content'

const ways = [
  { name: 'Call', text: contact.phone, link: `tel:${contact.phone.replaceAll(' ', '')}` },
  { name: 'Email', text: contact.email, link: `mailto:${contact.email}` },
  { name: 'LinkedIn', text: 'dhruvsoni1478', link: contact.linkedin },
  { name: 'GitHub', text: 'dhruvbakhai', link: contact.github },
]

export function Contact() {
  return (
    <footer className="band" id="contact">
      <h2>Get in touch</h2>
      <p className="summary">I’m open to full stack developer roles.</p>
      <div className="ways">
        {ways.map((way) => (
          <a key={way.name} href={way.link}>
            <b>{way.name}</b>
            <span>{way.text}</span>
            <svg viewBox="0 0 24 24" width="26" aria-hidden="true">
              <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        ))}
      </div>
      <p className="end"><span>Dhruv Bakhai</span> <span>Ahmedabad, Gujarat, India</span></p>
    </footer>
  )
}
