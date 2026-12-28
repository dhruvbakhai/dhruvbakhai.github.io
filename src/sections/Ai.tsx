import { aiFeatures } from '../content'
import { Tools } from '../Tools'
import { Workflow } from './Workflow'

export function Ai() {
  return (
    <section className="band night" id="ai">
      <h2>AI features, <span>built into real products</span></h2>
      <div className="ai-features">
        {aiFeatures.map((feature) => (
          <article className="panel" key={feature.name}>
            <h3>{feature.name}</h3>
            <p>{feature.text}</p>
            <ol className="flow">
              {feature.steps.map((step) => <li key={step.name}><b>{step.name}</b> {step.text}</li>)}
            </ol>
            <Tools list={feature.tools} />
          </article>
        ))}
      </div>
      <Workflow />
    </section>
  )
}
