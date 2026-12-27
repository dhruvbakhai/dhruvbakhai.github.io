import { work } from '../content'

export function Work() {
  return (
    <section className="band work" id="work">
      <h2>Fleets, clinics and loans</h2>
      <p className="lead">Company projects, so the code is private. These are the parts I can describe.</p>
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
