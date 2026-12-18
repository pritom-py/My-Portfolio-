import Image from 'next/image'
import {ArrowDown, ArrowRight, ArrowUpRight, Braces, BriefcaseBusiness, CheckCircle2, CodeXml, Cpu, GitBranch, Layers, Target, Workflow} from 'lucide-react'
import {ContactActions, leadTechnologies, Passport, SectionTitle, ServiceCards, SocialLinks, SystemFlow, TechIcon, WorkLink} from '@/components/portfolio-design'
import {HeroRain} from '@/components/hero-rain'
import {ProjectVideo} from '@/components/project-video'
import {ProjectCard} from '@/components/ui'
import {experience, featuredProjects, profile, projects, selectedRepositories, skills} from '@/content/portfolio'

function FloatingCode() {
  return <div className="developer-code" aria-label="Python developer profile example">
    <p><CodeXml size={15} aria-hidden/> developer.py <span aria-hidden/></p>
    <pre className="developer-full-code"><code><b>developer</b>{' = {\n  '}<em>&quot;name&quot;</em>{': '}<i>&quot;Pritom Sarker&quot;</i>{',\n  '}<em>&quot;role&quot;</em>{': '}<i>&quot;Backend Developer&quot;</i>{',\n  '}<em>&quot;stack&quot;</em>{': [\n    '}<i>{'"Python", "Django",\n    "FastAPI"'}</i>{'\n  ],\n  '}<em>&quot;focus&quot;</em>{': '}<i>&quot;Automation &amp; AI&quot;</i>{'\n}'}<span className="code-cursor" aria-hidden/></code></pre>
    <pre className="developer-mobile-code"><code><b>stack</b>{' = (\n  '}<i>{'"Python",\n  "Django",\n  "FastAPI"'}</i>{'\n)'}</code></pre>
  </div>
}

const strengths = [
  {icon:CodeXml,text:'Python-first development'}, {icon:BriefcaseBusiness,text:'Real-world business software'},
  {icon:Workflow,text:'Intelligent automation'}, {icon:Cpu,text:'Applied AI and ML projects'},
]
const process = [
  {icon:Target,title:'Understand the problem',text:'Clarify the workflow, constraints and expected outcome.'},
  {icon:Layers,title:'Design the solution',text:'Map data, interfaces and responsibilities before building.'},
  {icon:Braces,title:'Build and automate',text:'Implement the core workflow and automate repeatable steps.'},
  {icon:CheckCircle2,title:'Test and deliver',text:'Verify behavior, handle errors and document the handoff.'},
]

export default function Home() {
  const selectedProjects = featuredProjects.slice(0,6)
  const moreProjects = projects.filter(project=>!selectedProjects.includes(project))
  const walkthroughs = selectedProjects.filter(project=>project.videoPreview && project.demo)
  return <div className="shell portfolio-home">
    <section className="portrait-hero" aria-labelledby="hero-title">
      <HeroRain/>
      <div className="hero-intro">
        <p className="eyebrow">Python Backend Developer</p>
        <h1 id="hero-title">Hi, I’m <span className="gradient-text">{profile.name}.</span></h1>
        <p className="hero-subtitle">I build backend systems, automation &amp; intelligent solutions.</p>
        <p className="lead">I specialize in Python, Django, FastAPI, and automation, building scalable backend systems, reliable APIs, and intelligent software solutions that solve real-world problems.</p>
        <div className="actions hero-actions">
          <a className="button primary" href="#featured-projects">View My Work <ArrowUpRight size={17} aria-hidden/></a>
          <a className="button" href={profile.resume} download>Download CV <ArrowDown size={17} aria-hidden/></a>
          <a className="text-link" href={profile.resume}>View Resume</a>
        </div>
        <SocialLinks/>
      </div>
      <div className="hero-visual">
        <div className="portrait-orbit" aria-hidden/>
        <div className="hero-dots" aria-hidden/>
        <svg className="hero-arrow" viewBox="0 0 94 70" fill="none" aria-hidden><path d="M5 6C58 8 76 29 73 57m-12-12 12 16 14-12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <Image src="/pritom-hero.webp" width={1120} height={1039} sizes="(max-width: 730px) 90vw, 520px" alt="Pritom Sarker in a navy hoodie" preload fetchPriority="high" className="hoodie-portrait"/>
        <FloatingCode/>
      </div>
    </section>

    <section className="technology-band" aria-label="Technologies I work with" data-reveal>
      <p className="eyebrow">Technologies I work with</p>
      <ul>{leadTechnologies.map(name=><li key={name}><TechIcon name={name}/><span>{name}</span></li>)}</ul>
    </section>

    <section className="home-section about-preview panel" data-reveal aria-labelledby="about-preview-title">
      <Passport/>
      <div><p className="eyebrow">About me</p><h2 id="about-preview-title">A Developer Who Builds, Automates &amp; Solves.</h2><p>{profile.introduction}</p><WorkLink href="/about">Learn More About Me</WorkLink></div>
      <ul className="strength-grid">{strengths.map(({icon:Icon,text})=><li key={text}><Icon size={21} aria-hidden/><strong>{text}</strong></li>)}</ul>
    </section>

    <section className="home-section" data-reveal>
      <SectionTitle label="What I do" title="What I Can Build"/>
      <ServiceCards/>
    </section>

    <section className="home-section" data-reveal>
      <SectionTitle label="Technical skills" title="Technologies I Work With" action={<WorkLink href="/skills">View All Skills</WorkLink>}/>
      <div className="skill-preview-grid">{[skills[0],skills[2],skills[1],skills[3]].map(group=><article className="panel" key={group.title}>
        <h3>{group.title}</h3><p>{group.summary}</p>
        <div className="tags">{group.items.slice(0,5).map(name=><span key={name}><TechIcon name={name}/>{name}</span>)}</div>
      </article>)}</div>
    </section>

    <section className="home-section" id="featured-projects" data-reveal>
      <SectionTitle label="Selected projects" title="Some of My Recent Work" action={<WorkLink href="/projects">View All Projects</WorkLink>}/>
      <div className="project-grid">{selectedProjects.map(project=><ProjectCard key={project.slug} project={project} compact/>)}</div>
      {moreProjects.length>0 && <details className="more-projects">
        <summary className="button">More Projects</summary>
        <div className="project-grid">{moreProjects.map(project=><ProjectCard key={project.slug} project={project} compact/>)}</div>
      </details>}
      {walkthroughs.map(project=>project.videoPreview && project.demo && <details className="panel home-walkthrough" key={project.slug}>
        <summary>Watch the {project.title} walkthrough</summary>
        <ProjectVideo title={project.title} preview={project.videoPreview} href={project.demo}/>
      </details>)}
    </section>

    <section className="home-section" data-reveal>
      <SectionTitle label="Experience" title="My Professional Journey" action={<WorkLink href="/experience">View Full Experience</WorkLink>}/>
      <div className="triplet role-preview-list">{experience.map(role=><article className="panel role-preview" key={role.organization}>
        <span className="icon-tile"><BriefcaseBusiness size={20} aria-hidden/></span>
        <div><h3>{role.organization}</h3><p>{role.title}</p><p className="meta">{role.start} – {role.end}</p></div>
        <p>{role.summary}</p>
      </article>)}</div>
    </section>

    <section className="home-section solution-panel panel" data-reveal>
      <SectionTitle label="Engineering approach" title="From Complex Problems to Practical Solutions" description="An example of how a business workflow becomes a service, data pipeline and usable interface."/>
      <SystemFlow/>
    </section>

    <section className="home-section" data-reveal>
      <SectionTitle title="My Development Process"/>
      <ol className="process-grid">{process.map(({icon:Icon,title,text},index)=><li className="panel" key={title}>
        <div><Icon size={22} aria-hidden/><span aria-label={'Step '+(index+1)}>0{index+1}</span></div><h3>{title}</h3><p>{text}</p>
      </li>)}</ol>
    </section>

    <section className="home-section github-strip panel" data-reveal>
      <span className="icon-tile"><GitBranch size={25} aria-hidden/></span>
      <div><h2>GitHub &amp; Technical Work</h2><p>Browse selected repositories and application examples.</p>
        <div className="tags">{selectedRepositories.map(repo=><a key={repo} href={profile.github+'/'+encodeURIComponent(repo)}>{repo}</a>)}</div>
      </div>
      <a className="button" href={profile.github}>View GitHub <ArrowRight size={16} aria-hidden/></a>
    </section>

    <section className="home-section home-contact panel" data-reveal>
      <SectionTitle label="Contact" title="Have a Project in Mind?" description="I’m open to discussing backend development, automation, AI integration, and interesting software engineering opportunities."/>
      <ContactActions/>
    </section>
  </div>
}
