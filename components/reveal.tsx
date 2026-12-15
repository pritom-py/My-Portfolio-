'use client'

import {useEffect} from 'react'
import {usePathname} from 'next/navigation'

export function RevealSections() {
  const path = usePathname()

  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const markers = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('revealed')
        observer.unobserve(entry.target)
      }
    }, {threshold:.08})
    markers.forEach(marker => observer.observe(marker))
    return () => observer.disconnect()
  }, [path])

  return null
}
