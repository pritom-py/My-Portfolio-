import {notFound} from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import {projects} from '@/content/portfolio'
import {PageHeading} from '@/components/ui'
import {Markdown} from '@/components/markdown'
import {metadata as pageMetadata,safeJson,siteUrl} from '@/lib/site'
type Props={params:Promise<{slug:string}>}
export function generateStaticParams(){return projects.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props) {
  const {slug}=await params
  const item=projects.find(entry=>entry.slug===slug)
  return item ? pageMetadata(item.title,item.summary,'/projects/'+slug) : {}
}
export default async function CaseStudy({params}:Props) {
  const {slug}=await params
  const project=projects.find(entry=>entry.slug===slug)
  if(!project) notFound()
  return <div className="shell interior"><Link className="text-link" href="/projects">All projects</Link><PageHeading eyebrow={project.categories.join(' / ')} title={project.title} description={project.summary}/>
    <p>{project.status} · {project.contribution}</p><div className="tags">{project.stack.map(item=><span key={item}>{item}</span>)}</div>
    {project.image && <Image src={project.image.src} width={project.image.width} height={project.image.height} alt={project.image.alt}/>}
    {project.architecture?.length ? <section className="panel prose"><h2>System architecture</h2><ol>{project.architecture.map((node,index)=><li key={index}>{node}</li>)}</ol></section> : null}
    <div className="prose">{project.sections.map(section=><section key={section.heading}><h2>{section.heading}</h2><Markdown source={section.markdown}/></section>)}</div>
    <div className="actions">{project.source && <a className="button" href={project.source}>Source code</a>}{project.demo && <a className="button" href={project.demo}>View demo</a>}</div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJson({'@context':'https://schema.org','@type':'SoftwareSourceCode',name:project.title,description:project.summary,codeRepository:project.source,url:siteUrl ? new URL('/projects/'+slug,siteUrl).href : undefined})}}/>
  </div>
}