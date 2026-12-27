import { jobs, skills } from '../content'

export function About() {
  return (
    <section className="band about" id="about">
      <h2>From DevOps to full stack</h2>
      <div className="columns">
        <div>
          <p>
            I started in DevOps, building CI/CD pipelines and containers. Since 2023 I have built web products:
            interfaces in React and Vue, and the APIs behind them in Node.js.
          </p>
          <p>I have also led a team for a period, interviewed candidates and trained junior developers.</p>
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
