import { jobs } from '../content'
import { Tools } from '../Tools'

export function Experience() {
  return (
    <section className="band" id="experience">
      <h2>Experience</h2>
      {jobs.map((job) => (
        <article className="job" key={job.company}>
          <div className="job-head">
            <h3>{job.company}</h3>
            <p>{job.title}</p>
            <p className="soft">{job.years}</p>
          </div>
          <div>
            {job.work.map((item) => (
              <div className="job-work" key={item.name}>
                <h4>{item.name}</h4>
                <p>{item.text}</p>
                <Tools list={item.tools} />
              </div>
            ))}
          </div>
        </article>
      ))}
    </section>
  )
}
