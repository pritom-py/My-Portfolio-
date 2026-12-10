import Link from 'next/link'
import {ArrowDown,ArrowRight,ArrowUpRight,BarChart3,BrainCircuit,Braces,BriefcaseBusiness,CodeXml,Database,Layers,Server,Workflow,Zap} from 'lucide-react'
import {ParticleWave} from '@/components/ParticleWave'
import {profile,projects} from '@/content/portfolio'

const statistics = [
  {icon:BarChart3,label:'AI & Machine Learning',value:'Experiments',href:'/lab'},
  {icon:Server,label:'Backend APIs',value:'Django & FastAPI',href:'/skills'},
  {icon:Workflow,label:'Automation',value:'Python workflows',href:'/projects?category=Automation'},
] as const
const technologies = [
  {icon:Braces,label:'Python'}, {icon:CodeXml,label:'Django'}, {icon:Zap,label:'FastAPI'},
  {icon:Database,label:'PostgreSQL'}, {icon:Layers,label:'REST APIs'},
  {icon:BrainCircuit,label:'Machine Learning'}, {icon:Workflow,label:'Automation'},
] as const
const highlights = [
  {slug:'rent-a-car-platform',label:'Backend / API',art:'server'},
  {slug:'cv-comparison-tool',label:'AI / ML',art:'brain'},
  {slug:'project-data-extraction',label:'Automation / Data',art:'workflow'},
] as const

function ProjectArt({kind}: {kind:typeof highlights[number]['art']}) {
  return <svg className="feature-art" viewBox="0 0 144 124" aria-hidden="true" fill="none">
    <g stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round">
      {kind === 'server' && [0,1,2].map(layer=><g key={layer} transform={'translate(0 '+layer*22+')'}>
        <path fill="rgba(10,160,130,.11)" d="M19 32 72 8l53 24-53 25Zm0 0v10l53 25 53-25V32M72 57v10"/>
        <path opacity=".65" d="m37 32 35-16 35 16-35 16Zm-9 7 10 5m5 2 10 5"/>
      </g>)}
      {kind === 'brain' && <>
        <path fill="rgba(10,160,130,.1)" d="m70 97-13-4-13-12-17-4-10-15 5-18 9-10 7-15 17-7 15 7 15-7 17 7 7 15 11 10 5 18-10 15-17 4-13 12Z"/>
        <path d="m17 62 25-12 13-38 15 31 15-31 13 38 27 12-28 18-27 17-26-16Zm14-28 39 9 39-9M38 19l7 22-3 9 16 16-14 15m58-62-7 22 3 9-16 16 15 14M70 19v78M42 50l28 20 28-20M58 66l12-23 12 23"/>
        {[[42,50],[70,43],[98,50],[70,70],[44,81],[97,80]].map(([x,y])=><circle key={x+':'+y} cx={x} cy={y} r="2.5" fill="currentColor"/>)}
      </>}
      {kind === 'workflow' && <>
        <path d="M39 58h22V29h23m-23 29h44M61 58v31h23m24-60h9v60h-9" strokeDasharray="3 2"/>
        {[[14,46],[84,17],[105,46],[84,77]].map(([x,y])=><g key={x+':'+y}>
          <rect x={x} y={y} width="25" height="24" rx="4" fill="rgba(10,160,130,.15)"/>
          <path d={'M'+(x+6)+' '+(y+8)+'h13m-13 4h9m-9 4h11'}/>
        </g>)}
      </>}
    </g>
  </svg>
}

export default function Home() {
  return <div className="emerald-home">
    <section className="reference-hero narrow" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="hero-badge"><CodeXml size={17}/> AI · Backend · Python</p>
        <h1 id="hero-title"><span>From Data to</span><span className="mint-text">Intelligent Solutions.</span></h1>
        <p className="hero-description">Python developer and backend engineer building robust, scalable systems and intelligent applications with Machine Learning.</p>
        <div className="actions">
          <Link prefetch={false} className="button primary" href="/projects">See Projects <ArrowUpRight size={16}/></Link>
          {profile.resume && <a className="button" href={profile.resume} download>Resume <ArrowDown size={16}/></a>}
        </div>
      </div>
      <ParticleWave/>
      <ul className="hero-stats">
        {statistics.map(({icon:Icon,label,value,href})=><li key={label}>
          <Link prefetch={false} href={href}><span className="stat-icon"><Icon size={23}/></span><span><span className="stat-label">{label}</span><strong>{value}</strong></span></Link>
        </li>)}
      </ul>
    </section>
    <ul className="technology-strip narrow" aria-label="Technologies and practices">
      {technologies.map(({icon:Icon,label})=><li key={label}><Link prefetch={false} href="/skills"><Icon size={21}/>{label}</Link></li>)}
    </ul>
    <section className="feature-layout wide" aria-labelledby="feature-title">
      <div className="feature-intro">
        <p className="eyebrow">— Featured Projects</p>
        <h2 id="feature-title">Real-World Projects That <span className="mint-text">Deliver Impact.</span></h2>
        <p>A selection of end-to-end projects in backend development, machine learning, and automation.</p>
        <Link prefetch={false} className="button" href="/projects">View All Projects <ArrowRight size={16}/></Link>
      </div>
      {highlights.map(({slug,label,art})=>{
        const project=projects.find(entry=>entry.slug===slug)
        if (!project) return null
        return <article className="feature-card" key={slug}>
          <Link prefetch={false} href={'/projects/'+slug}>
            <span className="feature-label">{label}</span><ArrowUpRight className="feature-arrow" size={18}/>
            <ProjectArt kind={art}/>
            <h3>{project.title}</h3><p>{project.summary}</p>
            <ul className="feature-tags" aria-label="Technologies">{project.stack.slice(0,3).map(item=><li key={item}>{item}</li>)}</ul>
          </Link>
        </article>
      })}
    </section>
    <section className="experience-strip wide" aria-labelledby="experience-title">
      <div><p className="eyebrow"><BriefcaseBusiness size={16}/> Experience &amp; Achievements</p>
        <h2 id="experience-title">Building, Deploying, and Automating <span className="mint-text">Real-World Solutions.</span></h2></div>
      <ul>
        <li><Link href="/experience"><Server size={20}/>Backend Development</Link></li>
        <li><Link href="/projects?category=Automation"><CodeXml size={20}/>Python Automation</Link></li>
        <li><Link href="/lab"><BrainCircuit size={20}/>Applied AI</Link></li>
        <li><Link href="/projects?category=Business+Software"><BriefcaseBusiness size={20}/>Business Software</Link></li>
        <li><Link href="/projects?category=Data+Engineering"><Database size={20}/>Data Engineering</Link></li>
      </ul>
    </section>
  </div>
}