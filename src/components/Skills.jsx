import React from 'react'

const skills = ['HTML','CSS','JavaScript','React']

export default function Skills(){
  return (
    <section className="grid" aria-label="Skills" style={{marginTop:'1rem'}}>
      {skills.map(s=> <div className="card" key={s}><strong>{s}</strong></div>)}
    </section>
  )
}
