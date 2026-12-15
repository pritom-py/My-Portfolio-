import Image from 'next/image'
import Link from 'next/link'
import {ArrowDown, ArrowRight, ArrowUpRight, BarChart3, Binary, BrainCircuit, Braces, CodeXml, Database, GitBranch, Layers, Mail, MessageCircle, Server, Workflow} from 'lucide-react'
import {siDjango, siFastapi, siGit, siGithub, siNextdotjs, siNumpy, siPandas, siPostgresql, siPython, siReact, siSelenium, siTypescript, siVercel} from 'simple-icons'
import {profile} from '@/content/portfolio'
import type {ReactNode} from 'react'

const logos = {
  Python:siPython, Django:siDjango, FastAPI:siFastapi, PostgreSQL:siPostgresql, Git:siGit, GitHub:siGithub,
  'Next.js':siNextdotjs, React:siReact, NumPy:siNumpy, Pandas:siPandas, Selenium:siSelenium, TypeScript:siTypescript, Vercel:siVercel,
}
const logoColors: Record<string,string> = {Python:'#f7cd57',Django:'#52d6a6',FastAPI:'#53d8bd',PostgreSQL:'#82b3ea',Git:'#fb866d',Pandas:'#c8b8fb',NumPy:'#85b9fd'}
const fieldIcons = {'AI & ML':BrainCircuit, Automation:Workflow, 'Web Scraping':Database, 'Data Analysis':BarChart3} as const

export function TechIcon({name}: {name:string}) {
  const logo = logos[name as keyof typeof logos]
  if (logo) return <svg className="tech-icon" style={{color:logoColors[name] ?? 'currentColor'}} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={logo.path}/></svg>
  const Icon = fieldIcons[name as keyof typeof fieldIcons] ?? CodeXml
  return <Icon className="tech-icon" aria-hidden/>
}

export const leadTechnologies = ['Python','Django','FastAPI','PostgreSQL','Git','AI & ML','Automation','Data Analysis'] as const
export const services = [
  {icon:CodeXml, title:'Python Backend Development', text:'Build data-driven applications around clear business rules, reliable APIs and maintainable Python code.', tools:['Python','REST APIs','PostgreSQL']},
  {icon:Server, title:'Django & FastAPI Development', text:'Build web backends with permissions, data models and interfaces for frontend or business systems.', tools:['Django','Django REST Framework','FastAPI']},
  {icon:Workflow, title:'Workflow & Browser Automation', text:'Automate repeatable browser tasks, data collection and parts of everyday business workflows.', tools:['Selenium','Playwright','Python']},
  {icon:BrainCircuit, title:'AI Integration & Automation', text:'Add document extraction, candidate comparison and language-model workflows to real applications.', tools:['Gemini API','OCR','RAG']},
  {icon:Database, title:'Web Scraping & Data Engineering', text:'Collect, clean and shape structured data for reporting, dashboards and model preparation.', tools:['Pandas','CSV','Excel']},
  {icon:BarChart3, title:'Machine Learning & Predictive Analytics', text:'Prepare datasets, build predictive workflows and connect their outputs to analytical interfaces.', tools:['Python','NumPy','Streamlit']},
] as const

export const whatsapp = profile.phone ? 'https://wa.me/'+profile.phone.replace(/\D/g,'')+'?text='+encodeURIComponent('Hi Pritom, I would like to discuss a project or professional opportunity with you.') : undefined

export function SectionTitle({label,title,description,action}: {label?:string; title:string; description?:string; action?:ReactNode}) {
  return <div className="section-title">
    <div>{label && <p className="eyebrow">{label}</p>}<h2>{title}</h2>{description && <p>{description}</p>}</div>
    {action}
  </div>
}

export function WorkLink({href,children,primary=false}: {href:string;children:ReactNode;primary?:boolean}) {
  return <Link prefetch={false} href={href} className={primary ? 'button primary' : 'button'}>{children}<ArrowUpRight size={16} aria-hidden/></Link>
}

export function ResumeLinks({downloadLabel='Download Resume'}:{downloadLabel?:string}) {
  return <><a className="button" href={profile.resume}>View Resume</a><a className="button primary" href={profile.resume} download>{downloadLabel}<ArrowDown size={16} aria-hidden/></a></>
}

export function SocialLinks({includeEmail=true}:{includeEmail?:boolean}={}) {
  return <div className="social-links">
    <a className="icon-button" href={profile.github} aria-label="GitHub"><TechIcon name="GitHub"/></a>
    <a className="icon-button" href={profile.linkedin} aria-label="LinkedIn"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 8.5h4v13H4zM6 2.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM11 8.5h3.8v1.8a4.3 4.3 0 0 1 3.8-2c4 0 4.4 2.5 4.4 5.7v7.5h-4v-6.7c0-1.6-.1-3.3-2-3.3s-2.1 1.7-2.1 3.2v6.8H11z"/></svg></a>
    {includeEmail && <a className="icon-button" href={'mailto:'+profile.email} aria-label="Email"><Mail size={18} aria-hidden/></a>}
  </div>
}

export function Passport({className=''}:{className?:string}) {
  return <Image className={'passport '+className} src="/pritom-passport.webp" alt="Pritom Sarker" width={300} height={300} sizes="(max-width: 600px) 160px, 300px"/>
}

export function ServiceCards() {
  return <div className="service-grid">{services.map(({icon:Icon,title,text,tools})=><article className="panel service-card" data-reveal key={title}>
    <span className="icon-tile"><Icon size={22} aria-hidden/></span>
    <h3>{title}</h3><p>{text}</p>
    <div className="tags">{tools.map(tool=><span key={tool}>{tool}</span>)}</div>
  </article>)}</div>
}

const architecture = [
  {icon:Layers,title:'Business Problem'},{icon:Braces,title:'Python Backend'},{icon:Workflow,title:'Automation / AI'},
  {icon:Database,title:'Database'},{icon:BarChart3,title:'API / Dashboard'},
] as const

export function SystemFlow() {
  return <ol className="system-flow" aria-label="System architecture">{architecture.map(({icon:Icon,title},index)=><li key={title}>
    <span className="icon-tile"><Icon size={22} aria-hidden/></span><strong>{title}</strong>
    {index < architecture.length-1 && <ArrowRight className="flow-arrow" size={17} aria-hidden/>}
  </li>)}</ol>
}

const signals = {
  skills:[Binary, GitBranch, Database],
  projects:[Layers, Server, CodeXml],
  experience:[CodeXml, Workflow, BarChart3],
  contact:[Mail, MessageCircle, ArrowUpRight],
  writing:[Braces, CodeXml, Layers],
} as const

export function HeroSignal({kind}: {kind:keyof typeof signals}) {
  return <div className={'hero-signal signal-'+kind} aria-hidden>
    <svg className="signal-lines" width="100%" height="100%" viewBox="0 0 280 100" preserveAspectRatio="none"><path d="M12 68 C100 68 90 22 140 22 S190 68 268 68"/></svg>
    {signals[kind].map((Icon,index)=><span className="icon-tile" key={index}><Icon size={23}/></span>)}
  </div>
}

export function ContactActions() {
  return <div className="actions">
    <WorkLink href="/contact" primary>Get In Touch</WorkLink>
    {whatsapp && <a className="button" href={whatsapp}><MessageCircle size={17} aria-hidden/> WhatsApp</a>}
    <a className="button" href={'mailto:'+profile.email}><Mail size={17} aria-hidden/> Email</a>
    <SocialLinks includeEmail={false}/>
  </div>
}
