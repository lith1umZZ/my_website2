import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Nav(){
  const [scrolled, setScrolled] = useState(false)

  useEffect(()=>{
    function onScroll(){ setScrolled(window.scrollY > 8) }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return ()=> window.removeEventListener('scroll', onScroll)
  },[])
  return (
    <nav className={`py-4 border-b border-[#082033] ${scrolled? 'nav-scrolled':''}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-neon">CoolMusic</Link>
        <div className="space-x-4">
          <Link href="/blog" className="hover:text-neon transition hover:glow">博客</Link>
          <Link href="/about" className="hover:text-neon transition hover:glow">关于</Link>
          <Link href="/login" className="hover:text-neon transition hover:glow">登录</Link>
          <Link href="/admin" className="hover:text-neon transition hover:glow">管理员</Link>
        </div>
      </div>
    </nav>
  )
}
