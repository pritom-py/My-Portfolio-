import Link from 'next/link'
import {PageHeading,skillIcons} from '@/components/ui'
import {projects,skills} from '@/content/portfolio'
import {metadata as pageMetadata} from '@/lib/site'
export const metadata=pageMetadata('Skills','Python, Django, FastAPI, REST APIs and technical interests.','/skills')
export default function Skills() {
  return <div className="shell interior"><PageHeading eyebrow="Technical expertise" title="Skills and interests." description="Python and backend engineering, alongside an interest in automation and applied machine learning."/>
    <div className="grid">{skills.map((skill,index)=>{
      const Icon=skillIcons[index]
      return <section className="skill-card" key={skill.title}><Icon size={25}/><p className="eyebrow">{skill.kind}</p><h2>{skill.title}</h2><p>{skill.summary}</p><div className="tags">
        {skill.items.map(item=>projects.some(project=>project.stack.includes(item)) ? <Link key={item} href={'/projects?tech='+encodeURIComponent(item)}>{item}</Link> : <span key={item}>{item}</span>)}
      </div></section>
    })}</div></div>
}