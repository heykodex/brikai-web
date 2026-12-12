import Footer from './components/Footer'
import Nav from './components/Nav'
import Closing from './sections/Closing'
import Environments from './sections/Environments'
import Features from './sections/Features'
import Hero from './sections/Hero'
import HowItWorks from './sections/HowItWorks'
import { SessionProvider } from './showcase/session'

export default function App() {
  return (
    <SessionProvider>
      <a href="#main" className="sr-only z-50 bg-paper px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Environments />
        <Features />
        <HowItWorks />
        <Closing />
      </main>
      <Footer />
    </SessionProvider>
  )
}
