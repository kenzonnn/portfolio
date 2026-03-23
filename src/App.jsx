import Stars from './components/Stars'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Contact from './components/Contact'

function App() {
  return (
    <div className="bg-[#080818] min-h-screen text-white">
      <Stars />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
        <footer className="border-t border-gray-800/50 py-6 text-center text-gray-600 text-sm">
          Designed & Built by{' '}
          <span className="gradient-text font-medium">Kenza Ben Slimane</span>
        </footer>
      </div>
    </div>
  )
}

export default App
