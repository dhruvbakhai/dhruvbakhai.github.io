import { skills } from '../content'

export function Skills() {
  return (
    <section className="band" id="skills">
      <h2>Skills</h2>
      <div className="skills">
        {skills.map((group) => (
          <div key={group.name}>
            <h3>{group.name}</h3>
            <ul>{group.list.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  )
}
