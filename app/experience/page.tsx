import {BriefcaseBusiness,GraduationCap} from 'lucide-react'
import {certifications, education, experience, type Experience} from '@/content/portfolio'
import {PageHeading} from '@/components/ui'
import {ResumeLinks,SectionTitle} from '@/components/portfolio-design'
import {metadata as pageMetadata} from '@/lib/site'

export const metadata=pageMetadata('Experience','Pritom Sarker’s work experience, education and certifications.','/experience')

function ExperienceCard({entry}: {entry:Experience}) {
  return <article className="panel timeline-card" data-reveal>
    <div className="timeline-heading">
      <span className="icon-tile"><BriefcaseBusiness size={23} aria-hidden/></span>
      <div><h3>{entry.organization}</h3><p>{entry.title}</p></div>
      <div className="timeline-period"><span>{entry.start}{entry.end && ' – '+entry.end}</span>{entry.type && <small>{entry.type}</small>}</div>
    </div>
    <p>{entry.summary}</p>
    {entry.highlights && <ul className="experience-details">{entry.highlights.map(item=><li key={item}>{item}</li>)}</ul>}
    {entry.stack && <div className="tags">{entry.stack.map(item=><span key={item}>{item}</span>)}</div>}
  </article>
}

export default function ExperiencePage() {
  return <div className="shell interior experience-page">
    <PageHeading eyebrow="My Experience" title="My Professional Experience" description="My work in backend development, Python automation, data analytics and business software." kind="experience"/>
    <section className="section">
      <SectionTitle title="Work Experience"/>
      <div className="timeline">{experience.map(entry=><ExperienceCard key={entry.organization} entry={entry}/>)}</div>
    </section>
    <section className="section" data-reveal><SectionTitle title="Education"/>
      <div className="grid">{education.map(item=><article className="panel" key={item.title}><span className="icon-tile"><GraduationCap size={22} aria-hidden/></span><h3>{item.title}</h3><p>{item.organization} · {item.start} – {item.end}</p><p>{item.summary}</p></article>)}</div>
    </section>
    <section className="section" data-reveal>
      <SectionTitle title="Training & Certifications"/>
      <div className="triplet">{certifications.map(item=><article className="panel" key={item.title}><h3>{item.title}</h3><p>{item.issuer} · {item.year}</p></article>)}</div>
    </section>
    <section className="callout panel"><h2>Résumé</h2><div className="actions"><ResumeLinks downloadLabel="Download CV"/></div></section>
  </div>
}
