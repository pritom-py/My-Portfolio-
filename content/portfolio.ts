export const profile: {
  name: string
  role: string
  introduction: string
  email?: string
  github?: string
  linkedin?: string
  resume?: string
  photo?: string
  location?: string
} = {
  name: 'Pritom Sarker',
  role: 'Python & Backend Developer',
  introduction: "I'm a Python and Backend Developer focused on building reliable APIs, scalable backend applications, intelligent automation and data-driven software. I enjoy exploring machine learning and integrating AI into practical, real-world solutions.",
  email: 'pritom.sarker.dip@gmail.com',
  github: 'https://github.com/pritom-py',
  linkedin: 'https://www.linkedin.com/in/pritom-sarker-9060b718b/',
  location: 'Dhaka, Bangladesh',
  photo: '/pritom-sarker.jpg',
  resume: '/pritom-sarker-resume.pdf',
}

import {selectedProjects,labExperiments} from './projects'

export const categories = ['Backend','REST APIs','AI & ML','Automation','Data Engineering','Business Software','Full-Stack','Open Source'] as const
export type Project = {
  slug: string
  title: string
  summary: string
  contribution: string
  categories: readonly (typeof categories[number])[]
  stack: readonly string[]
  status: string
  date?: string
  featured?: boolean
  source?: string
  demo?: string
  image?: {src: string; alt: string; width: number; height: number}
  architecture?: readonly string[]
  sections: readonly {heading: string; markdown: string}[]
}
export type Article = {slug: string; title: string; summary: string; date: string; tags: string[]; markdown: string; published: boolean}
export type Experience = {title: string; organization: string; start: string; end?: string; summary: string; stack?: string[]}
export type Experiment = {title: string; objective: string; stack: string[]; methodology: string; status: string; limitations: string; results?: string; url?: string}
export const projects: readonly Project[] = selectedProjects
export const articles: readonly Article[] = []
export const experience: readonly Experience[] = [
  {title:'Full Stack Developer Intern',organization:'Maxwell Stamp Ltd.',start:'July 2025',end:'October 2025',summary:'Built Django REST APIs and contributed to CV parsing, comparison and formatting tools, a project dashboard and a partner database.',stack:['Python','Django REST Framework','Next.js','React']},
  {title:'Full Stack Developer',organization:'Rizqara Tech',start:'Project-based',summary:'Developed APIs and data workflows for RizQ Food and the Rizqara Tech website.',stack:['Django REST Framework','Next.js','React']},
]
export const education: readonly Experience[] = [
  {title:'Bachelor of Engineering',organization:'Canadian University of Bangladesh',start:'2022',summary:'Undergraduate engineering studies.'},
  {title:'Diploma in Engineering',organization:'Barishal Polytechnic Institute',start:'2017',end:'2022',summary:'Diploma program in engineering.'},
]
export const experiments: readonly Experiment[] = labExperiments
export const selectedRepositories: readonly string[] = ['QueryMind','akhi-rent-a-car','BookStore_API']
export const publishedArticles = articles.filter(article => article.published)
export const featuredProjects = projects.filter(project => project.featured).slice(0,6)
export const skills = [
  {title:'Backend Development',summary:'Reliable APIs and database-driven applications.',items:['Python','Django','Django REST Framework','FastAPI','REST APIs'],kind:'Core expertise'},
  {title:'AI & Machine Learning',summary:'Practical AI integration and machine learning exploration.',items:['Gemini','OCR','Machine learning'],kind:'Technical interests'},
  {title:'Intelligent Automation',summary:'Repeatable workflows for collecting and processing data.',items:['Selenium','Pandas','Web scraping','Workflow automation'],kind:'Technical interests'},
  {title:'Database Engineering',summary:'Data modeling and dependable business logic.',items:['PostgreSQL','SQL','Relational database design'],kind:'Core expertise'},
] as const
export const principles = [
  ['Clarity over unnecessary complexity','Make system boundaries and decisions easy to understand.'],
  ['Reliability before premature optimization','Define expected behavior and account for failures before tuning performance.'],
  ['Automation with measurable purpose','Start with a repeatable task and define what a better workflow should achieve.'],
] as const
export const navigation = [
  {href:'/',label:'Home'}, {href:'/about',label:'About'}, {href:'/projects',label:'Projects'},
  {href:'/skills',label:'Skills'},
  ...(experience.length || education.length ? [{href:'/experience',label:'Experience'}] : []),
  ...(experiments.length ? [{href:'/lab',label:'Lab'}] : []),
  ...(publishedArticles.length ? [{href:'/blog',label:'Writing'}] : []),
]