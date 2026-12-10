'use client'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {Menu,X} from 'lucide-react'
import {Github} from './github-icon'
import {useEffect,useRef,useState} from 'react'
import {navigation,profile} from '@/content/portfolio'

export function Nav() {
  const path = usePathname()
  const [open,setOpen] = useState(false)
  const [scrolled,setScrolled] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLElement>(null)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12)
    update()
    window.addEventListener('scroll',update,{passive:true})
    return () => window.removeEventListener('scroll',update)
  },[])
  useEffect(() => {
    if (!open) return
    menu.current?.querySelector('a')?.focus()
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('keydown',close)
    return () => document.removeEventListener('keydown',close)
  },[open])
  const links = navigation.map(({href,label}) => {
    const active = href === '/' ? path === href : path === href || path.startsWith(href + '/')
    return <Link prefetch={false} key={href} href={href} aria-current={active ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>
  })
  return <header className={scrolled || open ? 'header scrolled' : 'header'}>
    <div className="shell nav-row">
      <Link prefetch={false} href="/" className="brand" aria-label="PS. Pritom Sarker home" onClick={() => setOpen(false)}>PS<span>.</span></Link>
      <nav className="desktop-nav" aria-label="Primary">{links}</nav>
      <div className="nav-actions">
        {profile.github && <a className="icon-button" href={profile.github} aria-label="GitHub"><Github size={19}/></a>}
        {profile.resume && <a className="icon-button" href={profile.resume}>Resume</a>}
        <Link prefetch={false} className="button compact" href="/contact" onClick={() => setOpen(false)}>Let&apos;s Talk</Link>
        <button ref={toggle} className="icon-button menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
      <nav ref={menu} className="mobile-nav" id="mobile-nav" aria-label="Mobile primary" hidden={!open}>{links}</nav>
    </div>
  </header>
}