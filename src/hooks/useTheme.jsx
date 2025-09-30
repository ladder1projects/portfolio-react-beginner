import {useEffect} from 'react'

export function initTheme(){
  // initialize theme before React mounts to avoid FOUC — can be called inline in index.html if desired
  try{
    const t = localStorage.getItem('portfolio_theme') || 'light'
    document.documentElement.setAttribute('data-theme', t)
  }catch(e){}
}
