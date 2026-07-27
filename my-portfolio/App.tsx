import { useState } from 'react'
import Navbar from './src/components/Navbar'
import Hero from './src/components/Hero'
import About from './src/components/About'
import Skills from './src/components/Skills'
import Experience from './src/components/Experience'
import Projects from './src/components/Projects'
import Education from './src/components/Education'
import Contact from './src/components/Contact'
import Footer from './src/components/Footer'

function App() {
  return (
    <div className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
