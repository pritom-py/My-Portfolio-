import {selectedProjects,labExperiments} from './projects'

export const profile = {
  name: 'Pritom Sarker',
  role: 'Python Backend & Automation Developer',
  introduction: 'I build Python backends, business applications and data pipelines. My work spans Django and FastAPI services, React and Next.js interfaces, browser automation, and applied AI, including retrieval-augmented generation and predictive modeling.',
  email: 'pritomsarker406@gmail.com',
  github: 'https://github.com/pritom-py',
  linkedin: 'https://www.linkedin.com/in/pritom-sarker-9060b718b/',
  location: 'Dhaka, Bangladesh',
  phone: '+8801575738980',
  photo: '/pritom-passport.webp',
  resume: '/pritom-sarker-resume.pdf',
}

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
  frontendSource?: string
  demo?: string
  videoPreview?: string
  liveUrl?: string
  cardArchitecture?: readonly string[]
  image?: {src: string; alt: string; width: number; height: number}
  architecture?: readonly string[]
  sections: readonly {heading: string; markdown: string}[]
}
export type Article = {slug: string; title: string; summary: string; date: string; tags: string[]; markdown: string; published: boolean}
export type Experience = {
  title: string
  organization: string
  start: string
  end?: string
  type?: string
  summary: string
  highlights?: readonly string[]
  stack?: readonly string[]
}
export type Experiment = {title: string; objective: string; stack: string[]; methodology: string; status: string; limitations: string; results?: string; url?: string}
export const projects: readonly Project[] = selectedProjects
export const articles: readonly Article[] = []
export const experience: readonly Experience[] = [
  {
    title:'Python Automation Developer / Data Analyst', organization:'Data Insight LLC', start:'April 2026', end:'Present', type:'Full-time',
    summary:'Build Python automation and data pipelines for reporting, live sports analytics and machine learning.',
    highlights:[
      'Write Python scripts for web scraping, browser automation and recurring data collection. Clean and structure data for reporting and model training.',
      'Built live football data pipelines that feed match statistics into an analytics dashboard.',
      'Independently developed a weather prediction system, from data preparation through modeling and prediction.',
      'Prepare datasets, train models and integrate predictions. Automate website and WordPress operations and contribute to Odoo and Wix projects.',
    ],
    stack:['Python','Selenium','Playwright','Pandas','CSV','Excel','Machine Learning'],
  },
  {
    title:'Full Stack Developer', organization:'Rizqara Tech', start:'February 2025', end:'Present', type:'Project-based',
    summary:'Build and deploy client applications across database design, backend APIs and frontend integration.',
    highlights:[
      'Developed rental operations software for vehicle availability, driver salaries, customer dues and financial records.',
      'Built e-commerce storefronts and admin panels for products, orders and content.',
      'Implement business rules, permissions, payment records and notification workflows.',
    ],
  },
  {
    title:'Full Stack Developer Intern', organization:'Maxwell Stamp Ltd.', start:'July 2025', end:'January 2026', type:'Internship',
    summary:'Developed REST APIs and internal recruitment tools using Django, Django REST Framework and Next.js.',
    highlights:[
      'Independently built a CV comparison tool and a CV formatting system. Contributed to the team-developed CV parser and connected the tools so candidate information could be reused.',
      'Worked on QueryMind to identify and organize resumes from a company archive of approximately 100,000 CVs.',
      'Created a desktop file manager for internal document handling.',
    ],
    stack:['Python','Django','Django REST Framework','Next.js','Gemini API','OCR'],
  },
]
export const education: readonly Experience[] = [
  {title:'B.Sc. in Computer Science and Engineering',organization:'Canadian University of Bangladesh',start:'2022',end:'2026',summary:'CGPA 3.61 / 4.00'},
  {title:'Diploma in Computer Technology',organization:'Barishal Polytechnic Institute',start:'2017',end:'2021',summary:'CGPA 3.57 / 4.00'},
]
export const certifications = [
  {title:'Backend API Development with Python',issuer:'AI Quest',year:'2025'},
  {title:'Web Development',issuer:'BD Task',year:'2022'},
  {title:'Game & Animation',issuer:'Barishal Polytechnic Institute',year:'2018'},
] as const
export const languages = [
  {name:'Bangla',level:'Native'},
  {name:'English',level:'Professional working proficiency'},
  {name:'Hindi',level:'Limited working proficiency'},
] as const
export const experiments: readonly Experiment[] = labExperiments
export const selectedRepositories: readonly string[] = ['QueryMind','akhi-rent-a-car','BookStore_API']
export const publishedArticles = articles.filter(article => article.published)
export const featuredProjects = projects.filter(project => project.featured)
export const skills = [
  {title:'Backend & Programming',summary:'Design and implement APIs, permissions and application business rules.',items:['Python','Django','Django REST Framework','FastAPI','REST APIs','SQL','JavaScript','TypeScript','C','Flask','RBAC'],kind:'Core expertise'},
  {title:'Applied AI & Machine Learning',summary:'Integrate language models and build predictive workflows.',items:['Predictive Modeling','LLM Integration','Gemini API','LangChain','RAG','OCR'],kind:'Project experience'},
  {title:'Automation & Data Engineering',summary:'Collect, clean and structure data for dashboards, reporting and model training.',items:['Selenium','Playwright','Web Scraping','Browser Automation','Pandas','NumPy','Streamlit','Excel','CSV Processing','Data Pipelines','Microsoft Power Automate'],kind:'Core expertise'},
  {title:'Databases',summary:'Model relational data and work with SQL and document databases.',items:['PostgreSQL','MySQL','MongoDB','SQLite','NeonDB','Supabase'],kind:'Project experience'},
  {title:'Frontend & Business Platforms',summary:'Build usable interfaces and integrate business platforms.',items:['Next.js','React','Tailwind CSS','Odoo','WordPress','Wix'],kind:'Project experience'},
  {title:'Version Control & Deployment',summary:'Track changes and deploy applications to cloud platforms.',items:['Git','GitHub','Railway','Render','Vercel','AWS'],kind:'Project experience'},
] as const
export const principles = [
  ['Clarity over unnecessary complexity','Make system boundaries and decisions easy to understand.'],
  ['Reliability before premature optimization','Define expected behavior and account for failures before tuning performance.'],
  ['Automation with measurable purpose','Start with a repeatable task and define what a better workflow should achieve.'],
] as const
export const navigation = [
  {href:'/',label:'Home'}, {href:'/about',label:'About'}, {href:'/skills',label:'Skills'},
  {href:'/projects',label:'Projects'},
  ...(experience.length || education.length ? [{href:'/experience',label:'Experience'}] : []),
  ...(experiments.length ? [{href:'/lab',label:'Lab'}] : []),
  ...(publishedArticles.length ? [{href:'/blog',label:'Writing'}] : []),
  {href:'/contact',label:'Contact'},
]
