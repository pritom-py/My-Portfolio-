import Link from 'next/link'
import {BarChart3,BrainCircuit,Cloud,CodeXml,Database,Workflow} from 'lucide-react'
import {PageHeading} from '@/components/ui'
import {SectionTitle,ServiceCards,TechIcon} from '@/components/portfolio-design'
import {projects,skills} from '@/content/portfolio'
import {metadata as pageMetadata} from '@/lib/site'

export const metadata=pageMetadata('Skills','Python, Django, FastAPI, browser automation and applied AI skills.', '/skills')
const categories = [
  {icon:CodeXml,title:'Backend Engineering',summary:'Build REST services, data-backed business rules and role-based permissions.',items:skills[0].items,level:'Core practice'},
  {icon:Workflow,title:'Automation Engineering',summary:'Collect data and automate recurring browser and business tasks.',items:skills[2].items.filter(item=>['Selenium','Playwright','Web Scraping','Browser Automation','Microsoft Power Automate'].includes(item)),level:'Core practice'},
  {icon:BrainCircuit,title:'AI & Machine Learning',summary:'Integrate AI into document workflows and build practical prediction systems.',items:skills[1].items,level:'Project experience'},
  {icon:BarChart3,title:'Data Engineering & Analytics',summary:'Clean and transform data for reports, dashboards and model training.',items:skills[2].items.filter(item=>['Pandas','NumPy','Streamlit','Excel','CSV Processing','Data Pipelines'].includes(item)),level:'Core practice'},
  {icon:Database,title:'Database & Tools',summary:'Model persistent data, track changes, and deploy reliable services.',items:[...skills[3].items,...skills[5].items],level:'Project experience'},
  {icon:Cloud,title:'Additional Technologies',summary:'Build frontend interfaces and extend business and content platforms.',items:skills[4].items,level:'Project experience'},
]
export default function Skills() {
  return <div className="shell interior">
    <PageHeading eyebrow="My Skills" title="Technologies, Expertise & Technical Skills" description="The technologies I use to build backend systems, automate workflows and work with data." kind="skills"/>
    <section className="section"><SectionTitle title="Core Technical Skills"/>
      <div className="grid skill-groups">{categories.map(({icon:Icon,title,summary,items,level})=><article className="panel skill-card" data-reveal key={title}>
        <div className="skill-heading"><span className="icon-tile"><Icon size={23} aria-hidden/></span><div><p className="eyebrow">{level}</p><h3>{title}</h3></div></div>
        <p>{summary}</p>
        <div className="tags">{items.map(item=>projects.some(project=>project.stack.includes(item)) ? <Link key={item} href={'/projects?tech='+encodeURIComponent(item)}><TechIcon name={item}/>{item}</Link> : <span key={item}><TechIcon name={item}/>{item}</span>)}</div>
      </article>)}</div>
    </section>
    <section className="section" data-reveal><SectionTitle title="My Services"/><ServiceCards/></section>
  </div>
}
