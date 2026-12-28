import { certificates, education } from '../content'
import { Count } from '../Count'
import { Heading } from '../Heading'
import { usePause } from '../usePause'

// The fine line pattern printed on real certificates: one oval, drawn again and again while turning.
const turns = Array.from({ length: 30 }, (_, i) => i * 6)

function Seal({ id, year }: { id: string; year: string }) {
  const ref = usePause<HTMLDivElement>()

  return (
    <div className="seal" ref={ref} aria-hidden="true">
      <svg viewBox="-160 -160 320 320">
        <defs>
          <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="var(--warm-dark)" />
            <stop offset="0.5" stopColor="var(--fresh)" />
            <stop offset="1" stopColor="var(--accent)" />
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
      <Heading text="Certified in AWS," accent="trained as a computer engineer" />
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
        <article className="certificate degree">
          <div>
            <p className="soft">{education.place}</p>
            <h3>{education.degree}</h3>
            <p className="issued"><span><b>{education.years}</b></span></p>
          </div>
          <p className="score"><b><Count value={education.cpi} /></b> CPI out of 10</p>
        </article>
      </div>
    </section>
  )
}
