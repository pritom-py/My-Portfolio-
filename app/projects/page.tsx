import {Suspense} from 'react'
import {ProjectArchive} from '@/components/project-archive'
import {PageHeading,ProjectCard,ProfileLinks} from '@/components/ui'
import {projects} from '@/content/portfolio'
import {githubRepositories} from '@/lib/github'
import {metadata as pageMetadata} from '@/lib/site'
export const metadata=pageMetadata('Projects','Backend, automation and AI project case studies.','/projects')
export default async function Projects() {
  const repositories=await githubRepositories()
  return <div className="shell interior"><PageHeading eyebrow="My Projects" title="Building Solutions That Make a Difference" description="Explore business software, backend systems, automation and applied machine learning." kind="projects"/>
    {projects.length ? <Suspense fallback={<div className="project-grid">{projects.map(project=><ProjectCard key={project.slug} project={project}/>)}</div>}><ProjectArchive projects={projects}/></Suspense> : <div className="panel"><h2>No published case studies yet</h2><p>Case studies will appear here as they’re released.</p></div>}
    {repositories.length>0 && <section className="section"><h2>Selected repositories</h2><div className="grid">{repositories.map(({name,href,details})=><article className="panel" key={name}><h3><a className="text-link" href={href}>{name}</a></h3>{details && <><p>{details.description}</p><p>{details.language} · {details.stargazers_count} stars · Updated {details.updated_at.slice(0,10)}</p></>}</article>)}</div><ProfileLinks/></section>}
  </div>
}