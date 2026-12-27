import { education } from '../content'

export function Education() {
  return (
    <section className="band" id="education">
      <h2>Education</h2>
      <div className="studies">
        {education.map((item) => (
          <article key={item.name}>
            <p className="soft">{item.years}</p>
            <h3>{item.name}</h3>
            <p>{item.text}</p>
            <p className="soft">{item.place}</p>
            <p className="result">{item.result}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
