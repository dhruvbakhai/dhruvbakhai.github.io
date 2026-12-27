export function Tools({ list }: { list: string[] }) {
  return (
    <ul className="tools" aria-label="Tools">
      {list.map((tool) => <li key={tool}>{tool}</li>)}
    </ul>
  )
}
