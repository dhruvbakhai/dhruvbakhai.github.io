import { useState } from 'react'
import { fleetQuestions } from '../content'
import { whyStopped } from '../readOnly'
import { Tools } from '../Tools'

export function FleetAssistant() {
  const [chosen, setChosen] = useState(fleetQuestions[1])
  const [sql, setSql] = useState(chosen.sql)
  const stopped = whyStopped(sql)
  const edited = sql !== chosen.sql

  function choose(question: typeof chosen) {
    setChosen(question)
    setSql(question.sql)
  }

  return (
    <article className="panel assistant">
      <div>
        <h3>Fleet insight assistant</h3>
        <p className="summary">
          People ask about their fleet in plain words. The assistant writes the SQL, and only a query that reads data is
          allowed to run.
        </p>
        <div className="questions" role="group" aria-label="Example questions">
          {fleetQuestions.map((question) => (
            <button key={question.text} aria-pressed={question === chosen} onClick={() => choose(question)}>{question.text}</button>
          ))}
        </div>
        <Tools list={['Text to SQL', 'Python', 'FastAPI', 'Pydantic']} />
      </div>

      <div className="query">
        <label htmlFor="sql">Generated SQL. Change it and try to break the rule.</label>
        <textarea id="sql" spellCheck={false} rows={7} value={sql} onChange={(event) => setSql(event.target.value)} />
        <div className="verdict" data-stopped={stopped !== ''} aria-live="polite">
          <p><b>{stopped ? 'Stopped' : 'Allowed, read only'}</b> {stopped}</p>
          {!stopped && !edited && (
            <dl>{chosen.rows.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
          )}
          {!stopped && edited && <p>This query passes the check.</p>}
        </div>
        <small>Example questions and sample data. The check runs live on this page.</small>
      </div>
    </article>
  )
}
