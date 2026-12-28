import { skills } from '../content'
import { Heading } from '../Heading'
import { Tools } from '../Tools'

export function Skills() {
  return (
    <section className="band tinted" id="skills">
      <Heading text="What I work with," accent="layer by layer" />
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
