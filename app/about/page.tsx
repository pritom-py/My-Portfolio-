import Link from 'next/link'
import {Check, CodeXml, GraduationCap, Lightbulb, ShieldCheck, Target} from 'lucide-react'
import {PageHeading} from '@/components/ui'
import {Passport,ResumeLinks,SectionTitle,WorkLink} from '@/components/portfolio-design'
import {education,experience,languages,profile} from '@/content/portfolio'
import {metadata as pageMetadata} from '@/lib/site'

export const metadata=pageMetadata('About','Pritom Sarker’s Python backend, automation and applied AI journey.','/about')

const values=[
  {icon:CodeXml,title:'Clean & Maintainable Code',summary:'Keep boundaries, data contracts and business rules clear.'},
  {icon:Target,title:'Practical Problem Solving',summary:'Start from the workflow and choose tools that solve the actual problem.'},
  {icon:Lightbulb,title:'Continuous Learning',summary:'Use experiments and real projects to develop skills in AI and data engineering.'},
  {icon:ShieldCheck,title:'Reliability & Ownership',summary:'Follow a feature from design through testing, deployment and handoff.'},
]
const journey=[...education,...experience].sort((first,second)=>Date.parse(first.start)-Date.parse(second.start))

export default function About() {
  return <div className="shell interior about-page">
    <PageHeading eyebrow="About Me" title="Get to Know Me." description={profile.introduction} visual={<Passport/>}>
      <div className="actions"><ResumeLinks downloadLabel="Download CV"/><WorkLink href="/contact">Let’s Talk</WorkLink></div>
    </PageHeading>
    <section className="section about-story" data-reveal>
      <div><SectionTitle label="Professional biography" title="From software development to automation"/>
        <p>I started with computer technology and continued into computer science and engineering. I built business applications with Rizqara Tech, developed recruitment tools at Maxwell Stamp Ltd., and now build Python automation and data pipelines at Data Insight LLC.</p>
        <p>My work connects backend APIs, database design, automation and practical machine learning. I enjoy turning an existing workflow into a service people can operate and maintain.</p>
      </div>
      <ul className="check-list">{['Python, Django and FastAPI backend development','Browser automation and data extraction','Data preparation and predictive modeling','Business software and role-based workflows'].map(item=><li key={item}><Check size={17} aria-hidden/>{item}</li>)}</ul>
    </section>
    <section className="section" data-reveal><SectionTitle title="My Journey"/>
      <div className="timeline">{journey.map(item=><article className="panel" key={item.title+item.organization}>
        <p className="meta">{item.start} – {item.end}</p><h3>{item.title}</h3><p>{item.organization}</p>
      </article>)}</div>
    </section>
    <section className="section" data-reveal><SectionTitle title="Education"/>
      <div className="grid">{education.map(item=><article className="panel" key={item.title}><GraduationCap size={23} aria-hidden/><h3>{item.title}</h3><p>{item.organization} · {item.start} – {item.end}</p><p>{item.summary}</p></article>)}</div>
    </section>
    <section className="section" data-reveal><SectionTitle title="My Values"/>
      <div className="process-grid">{values.map(({icon:Icon,title,summary})=><article className="panel" key={title}><span className="icon-tile"><Icon size={22} aria-hidden/></span><h3>{title}</h3><p>{summary}</p></article>)}</div>
    </section>
    <section className="section"><SectionTitle title="Languages"/><ul className="tags">{languages.map(language=><li key={language.name}><span>{language.name} · {language.level}</span></li>)}</ul></section>
    <section className="callout panel"><div><h2>Explore the work</h2><p>See the business applications, automation pipelines and AI tools behind these skills.</p></div><Link className="button primary" href="/projects">Explore My Projects</Link></section>
  </div>
}
