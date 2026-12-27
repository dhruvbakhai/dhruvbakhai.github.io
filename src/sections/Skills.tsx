import { skills } from '../content'
import { Tools } from '../Tools'

export function Skills() {
  return (
    <section className="band tinted" id="skills">
      <h2>What I work with, <span>layer by layer</span></h2>
      <div className="skills">
        {skills.map((group) => (
          <article key={group.name}>
            <h3>{group.name}</h3>
            <p>{group.text}</p>
            <Tools list={group.list} />
          </article>
        ))}
      </div>
    </section>
  )
}
