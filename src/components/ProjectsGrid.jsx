import React from 'react'
import projects from '../data/projects'
import ProjectCard from './ProjectCard'

export default function ProjectsGrid(){
  return (
    <section id="projects" className="grid" aria-label="Projects">
      {projects.map(p=> <ProjectCard key={p.id} project={p} />)}
    </section>
  )
}
