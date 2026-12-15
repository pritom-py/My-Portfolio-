'use client'

import dynamic from 'next/dynamic'
import {Pause, Play} from 'lucide-react'
import {useEffect, useRef, useState} from 'react'

const WaveScene = dynamic(() => import('./wave-scene'), {ssr:false})

function hasHardwareWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2', {failIfMajorPerformanceCaveat:true})
    if (!gl) return false
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return !/swiftshader|llvmpipe|software rasterizer|microsoft basic render/i.test(renderer)
  } catch {
    return false
  }
}

export function ParticleWave() {
  const container = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [snapshot, setSnapshot] = useState(false)
  const [quality, setQuality] = useState(0)
  const [reduced, setReduced] = useState(true)

  useEffect(() => {
    const target = container.current
    if (!target) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mode = new URLSearchParams(location.search).get('wave')
    const fixedTime = mode === 'snapshot'
    let inView = false
    let initialized = false
    let canRender: boolean | undefined
    const update = () => {
      if (initialized && inView && !motion.matches && !fixedTime) {
        canRender ??= mode === 'animate' || hasHardwareWebGL()
      }
      const useWebGL = (!motion.matches && canRender === true) || fixedTime
      setEnabled(useWebGL)
      if (!useWebGL) setReady(false)
      setReduced(motion.matches)
      setVisible(inView && !document.hidden)
      setQuality(innerWidth >= 1440 ? 3 : innerWidth >= 1024 ? 2 : innerWidth >= 768 ? 1 : 0)
      setSnapshot(fixedTime)
    }
    const observer = new IntersectionObserver(([entry]) => {inView = entry.isIntersecting; update()})
    observer.observe(target)
    const timer = window.setTimeout(() => {initialized = true; update()}, fixedTime ? 0 : 1000)
    update()
    document.addEventListener('visibilitychange', update)
    window.addEventListener('resize', update)
    motion.addEventListener('change', update)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
      window.removeEventListener('resize', update)
      motion.removeEventListener('change', update)
    }
  }, [])

  const moving = visible && !paused && !reduced && !snapshot
  const webGL = enabled && ready && !failed
  return <div className="wave" ref={container} data-wave={webGL ? 'webgl' : 'fallback'} data-wave-motion={moving ? 'running' : 'paused'}>
    <div className="wave-static" aria-hidden="true"/>
    {enabled && !failed && <div className="wave-canvas" aria-hidden="true">
      <WaveScene active={moving} quality={quality} onReady={() => setReady(true)} onFailure={() => setFailed(true)}/>
    </div>}
    {!reduced && !snapshot && <button className="wave-toggle" type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? 'Play particle wave' : 'Pause particle wave'}>{paused ? <Play size={15}/> : <Pause size={15}/>}</button>}
  </div>
}