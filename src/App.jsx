import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import ProjectsGrid from './components/ProjectsGrid'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './app.css'

export default function App(){
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="container">
        <header className="header">
          <h1 style={{margin:0}}>Your Name</h1>
          <Navbar />
        </header>
        <main id="main">
          <Hero />
          <About />
          <h2>Projects</h2>
          <ProjectsGrid />
          <h2>Skills</h2>
          <Skills />
          <h2>Contact</h2>
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
