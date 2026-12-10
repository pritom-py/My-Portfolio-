import Link from 'next/link'
import Image from 'next/image'
import {ArrowDown,ArrowRight,Mail,BrainCircuit,Database,Layers,Terminal,Zap} from 'lucide-react'
import {Github} from './github-icon'
import {profile,skills,type Project} from '@/content/portfolio'

export const skillIcons = [Layers,BrainCircuit,Zap,Database]
export function Footer() {
  return <footer className="footer"><div className="shell foot-row">
    <div className="foot-identity"><Link prefetch={false} className="brand" href="/" aria-label="PS. Pritom Sarker home">PS<span>.</span></Link><p>Python Developer · Backend Engineer · ML Enthusiast</p></div>
    <small>© {new Date().getFullYear()} {profile.name}</small>
    <div className="foot-links">
      {profile.github && <a href={profile.github} aria-label="GitHub"><Github/></a>}
      {profile.linkedin && <a href={profile.linkedin} aria-label="LinkedIn"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 8.5h4v13H4zM6 2.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM11 8.5h3.8v1.8a4.3 4.3 0 0 1 3.8-2c4 0 4.4 2.5 4.4 5.7v7.5h-4v-6.7c0-1.6-.1-3.3-2-3.3s-2.1 1.7-2.1 3.2v6.8H11z"/></svg></a>}
      {profile.email && <a href={'mailto:'+profile.email} aria-label="Email"><Mail size={20}/></a>}
    </div>
  </div></footer>
}
export function PageHeading({eyebrow,title,description}: {eyebrow: string;title: string;description?: string}) {
  return <header className="page-heading"><p className="eyebrow"><span/>{eyebrow}</p><h1>{title}</h1>{description && <p className="lead">{description}</p>}</header>
}
export function ContactCallout() {
  return <section className="callout"><div><p className="eyebrow"><span/> Contact</p><h2>Let&apos;s build something meaningful.</h2><p>Backend engineering, intelligent automation and practical AI.</p></div><Link prefetch={false} className="button primary" href="/contact">Let&apos;s Talk <ArrowRight size={16}/></Link></section>
}
export function ProfileLinks() {
  return <>{profile.github && <a className="button" href={profile.github}><Github size={17}/> View GitHub</a>}{profile.resume && <><a className="button" href={profile.resume}>View Resume</a><a className="button" href={profile.resume} download><ArrowDown size={17}/> Download Resume</a></>}</>
}
export function Expertise() {
  return <section className="expertise" aria-label="Core expertise">{skills.map((skill,index) => {
    const Icon=skillIcons[index]
    return <div key={skill.title}><Icon size={22}/><h2>{skill.title}</h2><p>{index === 0 ? skill.items.join(', ')+'.' : skill.summary}</p></div>
  })}</section>
}
export function ArchitectureSteps({nodes}:{nodes:readonly string[]}) {
  return <ol className="architecture-steps" aria-label="Architecture flow">{nodes.map(node=><li key={node}>{node}</li>)}</ol>
}
export function ProjectCard({project}: {project: Project}) {
  return <article className="project-card">
    {project.image ? <Image width={project.image.width} height={project.image.height} src={project.image.src} alt={project.image.alt}/> : <div className="project-cover">{project.architecture?.length ? <ArchitectureSteps nodes={project.architecture}/> : <Terminal size={36}/>}</div>}
    <div className="project-body"><p className="eyebrow">{project.categories.join(' / ')} · {project.status}</p><h2>{project.title}</h2><p>{project.summary}</p><p>{project.contribution}</p>
    <div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
    <div className="actions"><Link prefetch={false} className="text-link" href={'/projects/'+project.slug}>View case study <ArrowRight size={16}/></Link>{project.source && <a className="text-link" href={project.source}>GitHub</a>}{project.demo && <a className="text-link" href={project.demo}>View demo</a>}</div></div>
  </article>
}