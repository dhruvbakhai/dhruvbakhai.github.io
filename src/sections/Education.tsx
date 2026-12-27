import { education } from '../content'

export function Education() {
  return (
    <section className="band" id="education">
      <h2>Education</h2>
      <article className="degree">
        <div>
          <h3>{education.degree}</h3>
          <p>{education.place}</p>
          <p className="soft">{education.years}</p>
        </div>
        <p className="score"><b>{education.cpi}</b> CPI out of 10</p>
      </article>
    </section>
  )
}
