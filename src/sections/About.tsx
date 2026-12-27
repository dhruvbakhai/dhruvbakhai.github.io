import { jobs, skills } from '../content'

export function About() {
  return (
    <section className="band about" id="about">
      <h2>I started in DevOps, so I care what happens after the merge</h2>
      <div className="columns">
        <div>
          <p>
            My first job was building the pipelines that ship other people’s code. Then I moved to the frontend and
            stayed. I like screens with a lot going on: tables, roles, live numbers, forms that never seem to end.
          </p>
          <p>I have also led a team for a while, interviewed candidates and trained juniors.</p>
          <dl>
            {skills.map((skill) => (
              <div key={skill.name}>
                <dt>{skill.name}</dt>
                <dd>{skill.list}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ol className="jobs">
          {jobs.map((job) => (
            <li key={job.years}>
              <span className="small">{job.years}</span>
              <h3>{job.title}</h3>
              <span>{job.place}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
