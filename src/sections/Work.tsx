import { work } from '../content'

export function Work() {
  return (
    <section className="band work" id="work">
      <h2>Selected work</h2>
      <p className="lead">Three production platforms I helped build. The code belongs to the companies, so it is private.</p>
      {work.map((item) => (
        <article key={item.name}>
          <div>
            <h3>{item.name}</h3>
            <p className="small">{item.where}</p>
          </div>
          <div>
            <p>{item.text}</p>
            <p><b>{item.part}</b></p>
            <p className="small">{item.tools}</p>
          </div>
          <ul className={item.separate ? 'flow apart' : 'flow'} aria-label={`Parts of the ${item.name.toLowerCase()}`}>
            {item.flow.map((part) => <li key={part}>{part}</li>)}
          </ul>
        </article>
      ))}
    </section>
  )
}
