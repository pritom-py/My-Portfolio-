import Link from 'next/link'
import {ArrowRight,Braces} from 'lucide-react'
import {Network} from '@/components/network'
import {ContactCallout,Expertise,ProfileLinks,ProjectCard} from '@/components/ui'
import {education,experience,experiments,featuredProjects,profile,publishedArticles} from '@/content/portfolio'

export default function Home() {
  return <div className="shell">
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><span/> PYTHON / BACKEND / AI &amp; ML</p>
        <p className="hero-intro">Hi, I&apos;m {profile.name}.</p>
        <h1>I build reliable backends and <em>intelligent systems.</em></h1>
        <p className="lead">{profile.introduction}</p>
        <div className="actions"><Link prefetch={false} className="button primary" href="/projects">Explore My Projects <ArrowRight size={17}/></Link><ProfileLinks/></div>
      </div>
      <Network/>
    </section>
    <Expertise/>
    {featuredProjects.length>0 && <section className="section"><div className="section-heading"><div><p className="eyebrow"><span/> Selected work</p><h2>Featured projects</h2></div><Link prefetch={false} className="text-link" href="/projects">All projects <ArrowRight size={17}/></Link></div><div className="project-grid featured">{featuredProjects.map(project => <ProjectCard key={project.slug} project={project}/>)}</div></section>}
    <section className="section about-preview"><div className="about-mark" aria-hidden="true"><Braces strokeWidth={.8} size={106}/></div><div><p className="eyebrow"><span/> About</p><h2>A backend developer with a curiosity for intelligence.</h2><p className="lead">I enjoy turning business requirements into maintainable systems and exploring where automation and machine learning can improve everyday workflows.</p><Link prefetch={false} className="text-link" href="/about">More about me <ArrowRight size={16}/></Link></div></section>
    {(experience.length+education.length)>0 && <section className="section"><h2>Experience and education</h2><p>{(experience[0] ?? education[0]).title} · {(experience[0] ?? education[0]).organization}</p><Link prefetch={false} className="text-link" href="/experience">Explore experience</Link></section>}
    {experiments.length>0 && <section className="section"><h2>Engineering lab</h2><p>{experiments[0].objective}</p><Link prefetch={false} className="text-link" href="/lab">Explore the lab</Link></section>}
    {publishedArticles.length>0 && <section className="section"><h2>Technical writing</h2><p>{publishedArticles[0].summary}</p><Link prefetch={false} className="text-link" href="/blog">Read articles</Link></section>}
    <ContactCallout/>
  </div>
}