import {notFound} from 'next/navigation'
import Link from 'next/link'
import {ArrowUpRight} from 'lucide-react'
import {projects} from '@/content/portfolio'
import {ArchitectureSteps,PageHeading,ProjectCard,ProjectVisual} from '@/components/ui'
import {ProjectVideo} from '@/components/project-video'
import {Markdown} from '@/components/markdown'
import {SectionTitle} from '@/components/portfolio-design'
import {metadata as pageMetadata,publicSiteUrl,safeJson} from '@/lib/site'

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
  const related=projects.filter(item=>item.slug!==slug && item.categories.some(category=>project.categories.includes(category))).slice(0,3)

  const projectMetadata = {
    '@context':'https://schema.org',
    '@type':project.source ? 'SoftwareSourceCode' : project.liveUrl ? 'SoftwareApplication' : 'CreativeWork',
    name:project.title,
    description:project.summary,
    codeRepository:project.source,
    url:new URL('/projects/'+slug,publicSiteUrl).href,
    sameAs:project.liveUrl,
  }

  return <div className="shell interior case-study">
    <Link prefetch={false} className="text-link" href="/projects">All projects</Link>
    <PageHeading eyebrow={project.categories.join(' / ')} title={project.title} description={project.summary} visual={<div className="case-hero-art"><ProjectVisual project={project}/></div>}>
      <div className="tags">{project.stack.map(item=><span key={item}>{item}</span>)}</div>
      <div className="actions">
        {project.source && <a className="button" href={project.source} target="_blank" rel="noopener noreferrer">{project.frontendSource ? 'Backend source' : 'Source code'} <ArrowUpRight size={15} aria-hidden/></a>}
        {project.frontendSource && <a className="button" href={project.frontendSource} target="_blank" rel="noopener noreferrer">Frontend source <ArrowUpRight size={15} aria-hidden/></a>}
        {project.videoPreview && project.demo && <a className="button primary" href="#project-video">Watch Demo</a>}
        {!project.videoPreview && project.demo && <a className="button primary" href={project.demo} target="_blank" rel="noopener noreferrer">View demo <ArrowUpRight size={15} aria-hidden/></a>}
        {project.liveUrl && <a className="button primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Visit Live Website <ArrowUpRight size={15} aria-hidden/></a>}
      </div>
    </PageHeading>
    <section className="panel"><p className="eyebrow">{project.status}</p><h2>My contribution</h2><p>{project.contribution}</p></section>
    {project.videoPreview && project.demo && <section id="project-video" className="case-study-video"><h2>Project overview</h2><ProjectVideo title={project.title} preview={project.videoPreview} href={project.demo}/></section>}
    {project.architecture?.length ? <section className="section panel"><h2>System architecture</h2><ArchitectureSteps nodes={project.architecture}/></section> : null}
    <div className="section case-sections">{project.sections.map(section=><section className="panel" key={section.heading}><h2>{section.heading}</h2><Markdown source={section.markdown}/></section>)}</div>
    {related.length>0 && <section className="section"><SectionTitle title="Related Projects"/><div className="project-grid">{related.map(item=><ProjectCard key={item.slug} project={item} compact/>)}</div></section>}
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJson(projectMetadata)}}/>
  </div>
}
