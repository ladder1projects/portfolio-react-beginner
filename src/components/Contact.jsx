import React from 'react'

export default function Contact(){
  return (
    <section id="contact" style={{padding:'1rem 0'}}>
      <div className="card">
        <h3>Contact</h3>
        <p>Email: <a href="mailto:you@example.com">you@example.com</a></p>
        <form onSubmit={e=>{e.preventDefault();alert('Thanks — this is a demo form.')}}>
          <label>
            Message
            <textarea name="message" rows="4" style={{width:'100%'}} />
          </label>
          <div style={{marginTop:'.5rem'}}>
            <button type="submit">Send</button>
          </div>
        </form>
      </div>
    </section>
  )
}
