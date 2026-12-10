import {experience,education,type Experience} from '@/content/portfolio'
import {PageHeading} from '@/components/ui'
import {metadata as pageMetadata} from '@/lib/site'
export const metadata={...pageMetadata('Experience','Professional experience and education.','/experience'),robots:{index:experience.length+education.length>0}}
function Timeline({title,entries}:{title:string;entries:readonly Experience[]}) {
  if(!entries.length) return null
  return <section className="section"><h2>{title}</h2><div className="timeline">{entries.map(entry=><article className="panel" key={entry.organization+entry.title+entry.start}><p className="eyebrow">{entry.start} {entry.end && '– '+entry.end}</p><h3>{entry.title}</h3><p>{entry.organization}</p><p>{entry.summary}</p>{entry.stack && <div className="tags">{entry.stack.map(item=><span key={item}>{item}</span>)}</div>}</article>)}</div></section>
}
export default function ExperiencePage() {
  return <div className="shell interior"><PageHeading eyebrow="Professional journey" title="Experience and education."/><Timeline title="Experience" entries={experience}/><Timeline title="Education" entries={education}/>{!experience.length&&!education.length&&<p>No experience or education entries have been published.</p>}</div>
}