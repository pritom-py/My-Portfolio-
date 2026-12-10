import type {Experiment, Project} from './portfolio'

const github='https://github.com/pritom-py/'
export const cvDemo='https://www.linkedin.com/posts/pritom-sarker-9060b718b_recruitmenttech-machinelearning-ocr-activity-7393135154036256768-EHCb'

export const selectedProjects: readonly Project[] = [
  {
    slug:'cv-comparison-tool', title:'CV Comparison Tool',
    summary:'Turns uploaded resumes into structured candidate records and job-fit recommendations for recruiter review.',
    contribution:'Built and presented the CV comparison workflow as a project at Maxwell Stamp Ltd.',
    categories:['Backend','REST APIs','AI & ML','Business Software'],
    stack:['Python','Django REST Framework','OCR','Next.js'], status:'Public demo', date:'2025-11-09', featured:true,
    demo:cvDemo,
    architecture:['CV upload','Django REST API','OCR and extraction','AI-assisted scoring','Next.js dashboard and DOCX export'],
    sections:[
      {heading:'Requirements',markdown:'Recruiters needed a way to compare resumes against job requirements while retaining a readable record of each assessment. Documents arrived as PDFs and images, so the workflow had to account for scanned inputs.'},
      {heading:'System design',markdown:'Django REST Framework handles document upload and archival. OCR extracts readable text and the workflow maps it into structured fields. A generative model produces job-fit recommendations with scoring rationale. Next.js presents the results and supports DOCX exports.'},
      {heading:'Technical trade-offs',markdown:'OCR makes scanned input usable, but recognition errors can change extracted details. The dashboard makes the scoring rationale available for recruiter review. The public demo uses mock or anonymized documents.'},
      {heading:'Scope and limitations',markdown:'The linked demo establishes the workflow. A representative evaluation dataset, independent model-quality results and current deployment details are outside the publicly documented scope.'},
    ],
  },
  {
    slug:'rent-a-car-platform', title:'Rent-a-Car Management Platform',
    summary:'A bilingual fleet and inquiry platform with a separate editorial workflow for staff.',
    contribution:'Built the rental and sales workflows and the content model for staff-managed listings.',
    categories:['Backend','Business Software','Full-Stack'],
    stack:['TypeScript','Next.js','Payload CMS','PostgreSQL'], status:'Public source', date:'2026-12-08', featured:true,
    source:github+'akhi-rent-a-car',
    architecture:['Localized website','Next.js','Payload CMS','PostgreSQL'],
    sections:[
      {heading:'Requirements',markdown:'Staff need to update fleet availability, fares and bilingual descriptions as inventory changes. The public website presents vehicles for rental and keeps sales listings in a separate workflow.'},
      {heading:'Data model and access',markdown:'Payload provides separate collections for rental vehicles, rental inquiries, sales vehicles and purchase inquiries. PostgreSQL stores content and records. Editors handle inventory and inquiry status. Super administrators manage users and can remove inquiries.'},
      {heading:'Technical trade-offs',markdown:'The inquiry queue keeps leads inside the admin workflow. Changes to content do not require a redeploy. Migration and seed steps are separate so ongoing content edits can be preserved.'},
      {heading:'Verification',markdown:'The public README documents type checking, an isolated database schema for testing, and the migration path for Vercel. Customer records and operational metrics are outside the scope of this case study.'},
    ],
  },
  {
    slug:'querymind', title:'QueryMind',
    summary:'A Python document-classification experiment that routes likely resumes from mixed files.',
    contribution:'Built a document workflow that combines filename screening, text extraction and OCR fallback.',
    categories:['AI & ML','Automation','Data Engineering'],
    stack:['Python','OCR','Excel'], status:'Public experiment', date:'2026-01-01', featured:true,
    source:github+'QueryMind',
    architecture:['Incoming documents','Filename checks','Text extraction and OCR','Classification','Excel report'],
    sections:[
      {heading:'Problem',markdown:'Manually sorting mixed documents creates repetitive review work. QueryMind classifies likely resumes across PDF, Word and RTF formats.'},
      {heading:'Methodology',markdown:'The workflow can use filename cues for obvious cases. Other documents go through content analysis, with OCR available when a PDF lacks extractable text. Concurrent processing handles batches, and the Excel output supports manual review.'},
      {heading:'Limitations',markdown:'Image quality and ambiguous filenames affect classification. The reported confidence is the system’s score. The public documentation does not establish calibration, accuracy, or performance on a representative dataset.'},
    ],
  },
  {
    slug:'project-data-extraction', title:'Project Data Extraction',
    summary:'Automates extraction of publicly listed project information into a reviewable spreadsheet.',
    contribution:'Developed the Python extraction and Excel reporting workflow.',
    categories:['Automation','Data Engineering','Backend'],
    stack:['Python','Django','Selenium','Pandas','Excel'], status:'Public source', date:'2025-06-19',
    source:github+'Scrape-MSL-International-Projects',
    architecture:['Public listings','Selenium','Pandas','Excel workbook'],
    sections:[
      {heading:'Requirements',markdown:'Collect international project listings into a spreadsheet, with Bangladesh entries outside the scope of the export.'},
      {heading:'Pipeline',markdown:'Selenium collects data from the published listings. Pandas structures the records into rows and columns for Excel export. The repository lists Django as part of the application stack.'},
      {heading:'Operational limits',markdown:'Changes to source markup may require updating the extraction logic. The public repository does not document monitoring, a service-level target, or throughput benchmarks.'},
    ],
  },
]

export const labExperiments: readonly Experiment[] = [
  {
    title:'QueryMind document classification',
    objective:'Identify likely resumes in a mixed incoming document batch.',
    stack:['Python','OCR','Excel'],
    methodology:'Screen filenames, extract available text, apply OCR to scanned PDFs and report classification results for review.',
    status:'Public experiment',
    limitations:'OCR depends on scan quality. Classification confidence has no published calibration or representative benchmark.',
    url:'/projects/querymind',
  },
]