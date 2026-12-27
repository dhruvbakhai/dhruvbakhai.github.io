import { projects } from '../content'
import { Tools } from '../Tools'

export function Projects() {
  return (
    <section className="band" id="projects">
      <h2>Two products, <span>from idea to working app</span></h2>
      {projects.map((project) => (
        <article className={`project ${project.id}`} key={project.id}>
          <div className="project-text">
            <h3>{project.name}</h3>
            <p className="summary">{project.summary}</p>
            <ul className="points">
              {project.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
            <Tools list={project.tools} />
            {project.code && <a className="button" href={project.code}>View the code</a>}
          </div>
          <div className="shots">
            <img className="wide" {...project.wide} loading="lazy" decoding="async" />
            <img className="phone" {...project.phone} loading="lazy" decoding="async" />
          </div>
        </article>
      ))}
    </section>
  )
}
