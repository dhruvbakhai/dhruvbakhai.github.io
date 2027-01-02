import { jobs } from '../content'
import { Heading } from '../Heading'
import { Tools } from '../Tools'

export function Experience() {
  return (
    <section className="band" id="experience">
      <Heading text="Where I have worked" />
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
                <div>
                  <p>{item.text}</p>
                  <Tools list={item.tools} />
                </div>
              </div>
            ))}
          </div>
        </article>
      ))}
    </section>
  )
}
