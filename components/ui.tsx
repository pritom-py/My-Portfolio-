import Link from 'next/link'
import Image from 'next/image'
import {ArrowDown,ArrowRight,ArrowUp,BrainCircuit,Database,Layers,Terminal,Zap} from 'lucide-react'
import {Github} from './github-icon'
import {navigation,profile,skills,type Project} from '@/content/portfolio'

export const skillIcons = [Layers,BrainCircuit,Zap,Database]
export function Footer() {
  return <footer className="footer"><div className="shell">
    <div className="footer-main"><div><Link prefetch={false} className="brand" href="/" aria-label="PS. Pritom Sarker home">PS<span>.</span></Link><p>Built with curiosity. Engineered with purpose.</p></div>
    <nav aria-label="Footer">{navigation.map(item => <Link prefetch={false} key={item.href} href={item.href}>{item.label}</Link>)}<Link prefetch={false} href="/contact">Contact</Link></nav></div>
    <div className="footer-bottom"><small>© {new Date().getFullYear()} {profile.name}</small><div>
      {profile.github && <a href={profile.github}>GitHub</a>}{profile.linkedin && <a href={profile.linkedin}>LinkedIn</a>}{profile.email && <a href={'mailto:'+profile.email}>Email</a>}{profile.resume && <a href={profile.resume}>Resume</a>}
      <a href="#top">Back to top <ArrowUp size={15}/></a>
    </div></div>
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