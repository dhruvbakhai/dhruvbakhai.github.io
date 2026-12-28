import { Header } from './Header'
import { Moving } from './Moving'
import { Ai } from './sections/Ai'
import { Certifications } from './sections/Certifications'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Moving />
        <Ai />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>
    </>
  )
}
