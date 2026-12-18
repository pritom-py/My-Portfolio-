import Link from 'next/link'
import Image from 'next/image'
import {ArrowRight,ArrowUp,ArrowUpRight,CodeXml,Database} from 'lucide-react'
import type {ReactNode} from 'react'
import {navigation,profile, type Project} from '@/content/portfolio'
import {HeroRain} from './hero-rain'
import {HeroSignal,ResumeLinks,SocialLinks,WorkLink} from './portfolio-design'

export function Footer() {
  return <footer className="footer"><div className="shell footer-layout">
    <div>
      <Link prefetch={false} className="brand" href="/" aria-label={profile.name+' home'}><CodeXml size={24} aria-hidden/>{profile.name}</Link>
      <p>Python backend development, automation and applied AI.</p>
      <a className="text-link" href={'mailto:'+profile.email}>{profile.email}</a>
    </div>
    <nav aria-label="Footer">{navigation.map(item=><Link prefetch={false} href={item.href} key={item.href}>{item.label}</Link>)}</nav>
    <SocialLinks/>
    <div className="footer-bottom"><small>© {new Date().getFullYear()} {profile.name}. All rights reserved.</small><a href="#top">Back to top <ArrowUp size={15} aria-hidden/></a></div>
  </div></footer>
}

export function PageHeading({eyebrow,title,description,children,visual,kind='writing'}: {
  eyebrow:string; title:string; description?:string; children?:ReactNode; visual?:ReactNode;
  kind?:'skills'|'projects'|'experience'|'contact'|'writing'
}) {
  const lastSpace = title.lastIndexOf(' ')
  return <header className="page-heading">
    <HeroRain/>
    <div className="page-heading-content">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{lastSpace > 0 ? <>{title.slice(0,lastSpace)} <span className="gradient-text">{title.slice(lastSpace+1)}</span></> : title}</h1>
      {description && <p className="lead">{description}</p>}
      {children}
    </div>
    <div className="page-hero-visual">{visual ?? <HeroSignal kind={kind}/>}</div>
  </header>
}

export function ContactCallout() {
  return <section className="callout panel" data-reveal><div><h2>Let’s build something useful.</h2><p>Backend engineering, automation and applied AI.</p></div><WorkLink href="/contact" primary>Let’s Talk</WorkLink></section>
}
export function ProfileLinks() {
  return <><a className="button" href={profile.github}>View GitHub</a><ResumeLinks/></>
}
export function ArchitectureSteps({nodes}:{nodes:readonly string[]}) {
  return <ol className="architecture-steps" aria-label="Architecture flow">{nodes.map(node=><li key={node}>{node}</li>)}</ol>
}

export function ProjectVisual({project}: {project:Project}) {
  if(project.image) return <Image className="project-image" width={project.image.width} height={project.image.height} src={project.image.src} alt={project.image.alt} sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw"/>
  const nodes = project.cardArchitecture ?? project.architecture?.slice(0,3) ?? project.stack.slice(0,3)
  return <div className="project-diagram">
    <div><Database size={15} aria-hidden/> Project architecture</div>
    <ol aria-label="Project architecture">{nodes.map((node,index)=><li key={node}><span>{String(index+1).padStart(2,'0')}</span>{node}</li>)}</ol>
  </div>
}

export function ProjectCard({project,compact=false}: {project:Project; compact?:boolean}) {
  const stack = project.stack.slice(0,6)
  const Title = compact ? 'h3' : 'h2'
  return <article className="project-card">
    <div className={project.cardArchitecture ? "project-cover project-cover-compact" : "project-cover"}><ProjectVisual project={project}/></div>
    <div className="project-body">
      <p className="eyebrow">{project.categories.slice(0,2).join(' · ')}</p>
      <Title>{project.title}</Title>
      <p>{project.summary}</p>
      {!compact && <p className="meta">{project.status}</p>}
      <div className="tags">{stack.map(item=><span key={item}>{item}</span>)}</div>
      <div className="actions"><Link prefetch={false} className="text-link" href={'/projects/'+project.slug}>View case study <ArrowRight size={16} aria-hidden/></Link>
        {project.source && <a className="text-link" href={project.source} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} aria-hidden/></a>}
        {project.demo && <a className="text-link" href={project.demo} target="_blank" rel="noopener noreferrer">{project.videoPreview ? 'Watch Demo' : 'View demo'} <ArrowUpRight size={14} aria-hidden/></a>}
        {project.liveUrl && <a className="text-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Visit Live Website <ArrowUpRight size={14} aria-hidden/></a>}
      </div>
    </div>
  </article>
}
