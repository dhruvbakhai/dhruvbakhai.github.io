import { jobs } from '../content'
import { Tools } from '../Tools'

export function Experience() {
  return (
    <section className="band" id="experience">
      <h2>Four years across the stack, <span>from pipelines to products</span></h2>
      {jobs.map((job) => (
        <article className="job" key={job.company}>
          <div className="job-head">
            <p className="years">{job.years}</p>
            <h3>{job.company}</h3>
            <p>{job.title}</p>
          </div>
          <div className="job-work">
            {job.work.map((item) => (
              <div key={item.name}>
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
