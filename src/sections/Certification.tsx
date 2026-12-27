import { certificate } from '../content'

export function Certification() {
  return (
    <section className="band certification" id="certification">
      <div>
        <h2>AWS Certified Solutions Architect</h2>
        <p className="summary">{certificate.text}</p>
        <dl>
          <div><dt>Level</dt><dd>{certificate.level}</dd></div>
          <div><dt>Exam</dt><dd>{certificate.exam}</dd></div>
          <div><dt>Issued</dt><dd>{certificate.issued}</dd></div>
        </dl>
      </div>
      <div>
        <h3>What the exam covers, by share</h3>
        <ul>
          {certificate.topics.map((topic) => (
            <li key={topic.name}>
              <span>{topic.name}</span>
              <b>{topic.share}%</b>
              <i style={{ width: `${(topic.share / 30) * 100}%` }} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
