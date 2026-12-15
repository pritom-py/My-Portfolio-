'use client'

import {useState} from 'react'
import {ArrowUpRight, Play} from 'lucide-react'

export function ProjectVideo({title, preview, href}: {title:string; preview:string; href:string}) {
  const [playing, setPlaying] = useState(false)

  return <div className="project-video">
    {playing ? (
      <iframe src={preview} title={title+' project overview'} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>
    ) : (
      <button type="button" className="video-poster" onClick={() => setPlaying(true)} aria-label={'Play '+title+' overview'}>
        <span className="video-play"><Play size={24} fill="currentColor" aria-hidden/></span>
        <strong>Watch the project overview</strong>
        <span>{title}</span>
      </button>
    )}
    <a className="text-link" href={href} target="_blank" rel="noreferrer">Open video in Google Drive <ArrowUpRight size={16} aria-hidden/></a>
  </div>
}
