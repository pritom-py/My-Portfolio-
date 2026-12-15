import type {Experiment, Project} from './portfolio'

const github='https://github.com/pritom-py/'
export const cvDemo='https://www.linkedin.com/posts/pritom-sarker-9060b718b_recruitmenttech-machinelearning-ocr-activity-7393135154036256768-EHCb'

export const selectedProjects: readonly Project[] = [
  {
    slug:'tasin-enterprise',
    title:'TASIN Enterprise',
    summary:'A rental operations platform for vehicle availability, trip assignments, customer accounts and financial reporting.',
    contribution:'Built the rental management workflows, finance and reporting features, permissions, and notification integrations.',
    categories:['Backend','Business Software','Full-Stack'],
    stack:['Python','Django','Next.js','TypeScript','PostgreSQL'],
    status:'Deployed project',
    featured:true,
    source:'https://github.com/vextoriondev/Rent-A-Car-server',
    frontendSource:'https://github.com/vextoriondev/Rent-A-Car-client',
    demo:'https://drive.google.com/file/d/1zAqlSKq9xeJUk4Wv1p83QTN6mFKD36uI/view?usp=drivesdk',
    videoPreview:'https://drive.google.com/file/d/1zAqlSKq9xeJUk4Wv1p83QTN6mFKD36uI/preview',
    architecture:['Next.js frontend on Vercel','Django backend on Railway','PostgreSQL application data'],
    sections:[
      {heading:'Business problem',markdown:'Rental operations need to coordinate vehicles, drivers and trips while tracking what clients, drivers and vehicle owners owe or are owed.'},
      {heading:'Rental operations',markdown:'Manage vehicle availability, trip assignments, and records for clients, drivers and vehicle owners in one system.'},
      {heading:'Finance and reporting',markdown:'Track driver salaries and advances, owner payments, fuel and garage expenses, and customer dues. Financial ledgers, invoices and payment tracking support income, expense and profit-and-loss reporting.'},
      {heading:'Access and notifications',markdown:'Role-based access controls protect operational records. Staff can upload vehicle and driver documents, and SMS and email workflows send updates for trip assignments and financial transactions.'},
    ],
  },
  {
    slug:'zivnass-football-analytics',
    title:'Zivnass Football Live Analytics',
    summary:'A Python data pipeline and Streamlit dashboard for live match statistics, historical fixtures and prediction outputs.',
    contribution:'Built the live data collection pipeline, prepared training data and helped integrate model outputs with dashboard statistics.',
    categories:['AI & ML','Automation','Data Engineering'],
    stack:['Python','Selenium','Playwright','Pandas','Streamlit','Machine Learning'],
    status:'Public source',
    featured:true,
    source:github+'Football-prediction-System-Automation-Machine-Learning-',
    architecture:['Live match statistics and historical data','Concurrent collection and CSV processing','Prediction outputs and Streamlit dashboard'],
    sections:[
      {heading:'Problem',markdown:'Live fixtures change independently. An analytical dashboard needs to associate updates with the correct match and keep recent events available alongside historical data.'},
      {heading:'Data collection',markdown:'The pipeline detects live matches, monitors multiple fixtures concurrently and saves minute-by-minute events and statistics in structured CSV files. Historical head-to-head data adds context to live analysis.'},
      {heading:'Dashboard and predictions',markdown:'I worked on matching commentary to fixtures, displaying live information in Streamlit, preparing training data and integrating prediction outputs for goals and match events.'},
    ],
  },

  {
    slug:'cv-comparison-tool', title:'CV Comparison Tool',
    summary:'Turns uploaded resumes into structured candidate records and job-fit recommendations for recruiter review.',
    contribution:'Independently built CV comparison and formatting tools and contributed to the team-developed parser at Maxwell Stamp Ltd.',
    categories:['Backend','REST APIs','AI & ML','Business Software'],
    stack:['Python','Django REST Framework','OCR','Next.js'], status:'Public demo', date:'2025-11-09', featured:true,
    demo:cvDemo,
    architecture:['CV upload','Django REST API','OCR and extraction','AI-assisted scoring','Next.js dashboard and DOCX export'],
    sections:[
      {heading:'Requirements',markdown:'Recruiters needed a way to compare resumes against job requirements while retaining a readable record of each assessment. Documents arrived as PDFs and images, so the workflow had to account for scanned inputs.'},
      {heading:'System design',markdown:'Django REST Framework handles document upload and archival. OCR extracts readable text and the workflow maps it into structured fields. A generative model produces job-fit recommendations with scoring rationale. Next.js presents the results and supports DOCX exports.'},
      {heading:'Parsing and formatting',markdown:'The team-developed parser extracts qualifications, employment history and technical skills. I built a formatting tool that converts candidate information into World Bank-format Word documents and helped connect the tools so recruitment teams could reuse extracted information.'},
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
      {heading:'Public site and staff workflow',markdown:'Visitors browse rental and sales listings in either supported language and submit the corresponding inquiry. Staff maintain availability and descriptions in the editorial interface and follow up through its inquiry queues.'},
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