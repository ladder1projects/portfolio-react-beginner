import React from 'react'

export default function ProjectCard({project}){
  return (
    <article className="card" tabIndex="0" aria-labelledby={'p-'+project.id}>
      <h4 id={'p-'+project.id}>{project.title}</h4>
      <p style={{color:'var(--muted)'}}>{project.description}</p>
      <p><strong>Tech:</strong> {project.tech.join(', ')}</p>
      <p>
        {project.repo && <a href={project.repo} target="_blank" rel="noreferrer">Repo</a>}
        {' '}
        {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Demo</a>}
      </p>
    </article>
  )
}
