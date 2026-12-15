'use client'
import {useSearchParams} from 'next/navigation'
import {LayoutGroup,motion,useReducedMotion} from 'motion/react'
import {categories,type Project} from '@/content/portfolio'
import {ProjectCard} from '@/components/ui'

const featuredCategories = [['','All Projects'],['Backend','Backend'],['Automation','Automation'],['AI & ML','AI & ML'],['Business Software','Business Software'],['Data Engineering','Data Analytics']] as const

export function ProjectArchive({projects}: {projects:readonly Project[]}) {
  const params=useSearchParams()
  const reduced=useReducedMotion()
  const query=params.get('q') ?? ''
  const category=params.get('category') ?? ''
  const technology=params.get('tech') ?? ''
  const sort=params.get('sort') ?? 'featured'
  const technologies=[...new Set(projects.flatMap(project=>project.stack))].sort()
  function update(key:string,value:string) {
    const next=new URLSearchParams(window.location.search)
    if(value) next.set(key,value)
    else next.delete(key)
    const search=next.toString()
    window.history.replaceState(null,'',window.location.pathname+(search?'?'+search:''))
  }
  const results=projects.filter(project=>{
    const haystack=[project.title,project.summary,project.contribution,...project.stack,...project.categories].join(' ').toLowerCase()
    return haystack.includes(query.trim().toLowerCase()) && (!category || project.categories.some(item=>item===category)) && (!technology || project.stack.includes(technology))
  }).sort((a,b)=>sort==='date' ? (b.date??'').localeCompare(a.date??'') : Number(Boolean(b.featured))-Number(Boolean(a.featured)))
  return <>
    <div className="category-tabs" role="group" aria-label="Project categories">
      {featuredCategories.map(([value,label])=><button key={label} type="button" aria-pressed={category===value} onClick={()=>update('category',value)}>{label}</button>)}
    </div>
    <div className="filters" role="search" aria-label="Project filters">
      <label>Search projects<input type="search" value={query} onChange={event=>update('q',event.target.value)} placeholder="Name, topic or technology"/></label>
      <label>Category<select value={category} onChange={event=>update('category',event.target.value)}><option value="">All categories</option>{categories.map(item=><option key={item}>{item}</option>)}</select></label>
      <label>Technology<select value={technology} onChange={event=>update('tech',event.target.value)}><option value="">All technologies</option>{technologies.map(item=><option key={item}>{item}</option>)}</select></label>
      <label>Sort by<select value={sort} onChange={event=>update('sort',event.target.value)}><option value="featured">Featured</option><option value="date">Newest</option></select></label>
    </div>
    <p className="results" role="status">{results.length} {results.length===1?'project':'projects'}</p>
    {results.length ? <LayoutGroup><div className="project-grid">{results.map(project=><motion.div layout={reduced ? false : 'position'} transition={{duration:.24}} key={project.slug}><ProjectCard project={project}/></motion.div>)}</div></LayoutGroup> : <div className="panel"><h2>No matching projects</h2><button className="button" onClick={()=>window.history.replaceState(null,'',window.location.pathname)}>Clear filters</button></div>}
  </>
}