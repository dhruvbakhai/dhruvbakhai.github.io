import { fleetQuestions } from '../content'

const [example] = fleetQuestions
const highest = Math.max(...example.rows.map(([, cost]) => toNumber(cost)))

function toNumber(cost: string) {
  return Number(cost.replace(',', ''))
}

// How the fleet insight assistant answers: a question, the query, the check, the answer. The parts appear in that order.
export function AnswerCard() {
  return (
    <div className="answer-card">
      <h2>Fleet insight assistant</h2>
      <p className="asked">{example.text}</p>
      <pre tabIndex={0} aria-label="Generated SQL">{example.sql}</pre>
      <p className="checked"><b>Read only.</b> Only SELECT and WITH can run.</p>
      <dl>
        {example.rows.map(([name, cost]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd><i style={{ width: `${(toNumber(cost) / highest) * 100}%` }} /></dd>
            <dd>{cost}</dd>
          </div>
        ))}
      </dl>
      <p className="answer-end"><span>Example with sample data</span> <a href="#ai">Try it yourself</a></p>
    </div>
  )
}
