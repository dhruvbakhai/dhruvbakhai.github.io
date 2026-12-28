import { Fragment } from 'react'

type Props = { level?: 'h1' | 'h2'; text: string; accent?: string }

// A heading whose words rise one after another. The accent words come last, in the accent colour.
export function Heading({ level: Tag = 'h2', text, accent = '' }: Props) {
  const first = text.split(' ')
  const words = (list: string[], start: number) => list.map((word, i) => (
    <Fragment key={i}><span className="word" style={{ '--i': start + i }}>{word}</span>{' '}</Fragment>
  ))
  return (
    <Tag className="heading">
      {words(first, 0)}
      {accent && <span className="accent">{words(accent.split(' '), first.length)}</span>}
    </Tag>
  )
}
