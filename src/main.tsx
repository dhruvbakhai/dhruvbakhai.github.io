import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { visitCounter } from './content'
import './tailwind.css'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Added after the page is drawn, so it never slows the first view. It skips visits from localhost by itself.
if (visitCounter) {
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://gc.zgo.at/count.js'
  script.dataset.goatcounter = `https://${visitCounter}.goatcounter.com/count`
  document.body.append(script)
}
