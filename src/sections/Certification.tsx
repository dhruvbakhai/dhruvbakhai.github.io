import { certificate } from '../content'

// The fine line pattern printed on real certificates: one oval, drawn again and again while turning.
const turns = Array.from({ length: 30 }, (_, i) => i * 6)

function Seal() {
  return (
    <svg className="seal" viewBox="-160 -160 320 320" aria-hidden="true">
      <defs>
        <linearGradient id="seal-color" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#12b981" />
          <stop offset="0.5" stopColor="#1597e5" />
          <stop offset="1" stopColor="#2146f0" />
        </linearGradient>
      </defs>
      <g className="seal-lines" fill="none" stroke="url(#seal-color)">
        {turns.map((turn) => <ellipse key={turn} rx="154" ry="98" transform={`rotate(${turn})`} />)}
      </g>
      <circle r="76" fill="#fff" />
      <text textAnchor="middle" y="15">2023</text>
    </svg>
  )
}

export function Certification() {
  return (
    <section className="band" id="certification">
      <h2>Certification</h2>
      <article className="certificate">
        <div>
          <p className="soft">Amazon Web Services</p>
          <h3>AWS Certified Solutions Architect, Associate</h3>
          <p className="summary">{certificate.text}</p>
          <p className="issued"><span>Issued <b>{certificate.issued}</b></span> <span>Exam <b>{certificate.exam}</b></span></p>
        </div>
        <Seal />
      </article>
    </section>
  )
}
