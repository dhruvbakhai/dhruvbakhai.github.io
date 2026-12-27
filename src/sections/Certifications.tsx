import { certificates } from '../content'

// The fine line pattern printed on real certificates: one oval, drawn again and again while turning.
const turns = Array.from({ length: 30 }, (_, i) => i * 6)

function Seal({ id, year }: { id: string; year: string }) {
  return (
    <div className="seal" aria-hidden="true">
      <svg viewBox="-160 -160 320 320">
        <defs>
          <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#64c768" />
            <stop offset="0.5" stopColor="#10ae80" />
            <stop offset="1" stopColor="#087763" />
          </linearGradient>
        </defs>
        <g fill="none" stroke={`url(#${id})`}>
          {turns.map((turn) => <ellipse key={turn} rx="154" ry="98" transform={`rotate(${turn})`} />)}
        </g>
      </svg>
      <span>{year}</span>
    </div>
  )
}

export function Certifications() {
  return (
    <section className="band" id="certifications">
      <h2>Certifications</h2>
      <div className="certificates">
        {certificates.map((certificate) => (
          <article className="certificate" key={certificate.exam}>
            <Seal id={certificate.exam} year={certificate.issued.slice(-4)} />
            <p className="soft">Amazon Web Services</p>
            <h3>{certificate.name}</h3>
            <p className="about">{certificate.text}</p>
            <p className="issued"><span>Issued <b>{certificate.issued}</b></span> <span>Exam <b>{certificate.exam}</b></span></p>
          </article>
        ))}
      </div>
    </section>
  )
}
