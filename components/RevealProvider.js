import { useEffect } from 'react'

export default function RevealProvider(){
  useEffect(()=>{
    if(typeof window === 'undefined') return
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.add('show')
          obs.unobserve(e.target)
        }
      })
    }, { threshold: 0.12 })

    const els = Array.from(document.querySelectorAll('.reveal'))
    els.forEach((el, i)=>{
      // staggered reveal delay (with slight jitter)
      const base = 120 // ms
      const jitter = Math.round((Math.random()-0.5) * 60)
      const delay = i * base + jitter
      el.style.transitionDelay = `${delay}ms`
      // also stagger inner accent animation if present
      const accent = el.querySelector('.card-accent')
      if(accent) accent.style.animationDelay = `${delay}ms`
      obs.observe(el)
    })

    return ()=> obs.disconnect()
  },[])

  return null
}
