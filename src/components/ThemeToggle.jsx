import React, {useEffect, useState} from 'react'

const STORAGE_KEY = 'portfolio_theme'

export default function ThemeToggle(){
  const [theme, setTheme] = useState(()=> {
   // initialize from localStorage or default to 'light'
  })

  useEffect(()=> {
    // apply to root for avoiding FOUC
   
  },[theme])

  function toggle(){
    // toggle theme and persist to localStorage
  }

  return (
    <button className="theme-toggle" onClick={toggle} aria-pressed={theme==='dark'} aria-label="Toggle theme">
      {theme === 'light' ? '🌞 Light' : '🌙 Dark'}
    </button>
  )
}
