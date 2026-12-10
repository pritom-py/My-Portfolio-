import {experiments} from '@/content/portfolio'
import {PageHeading} from '@/components/ui'
import {metadata as pageMetadata} from '@/lib/site'
export const metadata={...pageMetadata('Engineering Lab','AI, machine learning and automation experiments.','/lab'),robots:{index:experiments.length>0}}
export default function Lab() {
  return <div className="shell interior"><PageHeading eyebrow="AI & machine learning" title="Engineering lab." description="Experiments in data, machine learning and intelligent automation."/>
    {experiments.length ? <div className="grid">{experiments.map(item=><article className="panel" key={item.title}><p className="eyebrow">{item.status}</p><h2>{item.title}</h2><p>{item.objective}</p><div className="tags">{item.stack.map(tech=><span key={tech}>{tech}</span>)}</div><p>{item.methodology}</p><p>{item.limitations}</p>{item.results && <p>{item.results}</p>}{item.url && <a className="text-link" href={item.url}>Explore experiment</a>}</article>)}</div> : <p>No experiments have been published.</p>}
  </div>
}