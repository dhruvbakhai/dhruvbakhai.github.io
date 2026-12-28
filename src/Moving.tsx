import { skills } from './content'
import { usePause } from './usePause'

const names = skills.flatMap((group) => group.list)

// The names of the tools, passing by in one endless line. The second copy hides the jump back to the start.
export function Moving() {
  const ref = usePause<HTMLDivElement>()

  return (
    <div className="moving" ref={ref} aria-hidden="true">
      {[1, 2].map((copy) => (
        <ul key={copy}>{names.map((name) => <li key={name}>{name}</li>)}</ul>
      ))}
    </div>
  )
}
