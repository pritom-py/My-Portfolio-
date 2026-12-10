import type {Metadata} from 'next'
import {GeistSans} from 'geist/font/sans'
import {GeistMono} from 'geist/font/mono'
import {Nav} from '@/components/nav'
import {Footer} from '@/components/ui'
import {profile} from '@/content/portfolio'
import {siteUrl,safeJson} from '@/lib/site'
import './globals.css'

const description='Pritom Sarker, Python and Backend Developer. APIs, database-driven applications, automation and practical AI.'
export const metadata: Metadata = {
  metadataBase:siteUrl,
  title:{default:'Pritom Sarker | Python & Backend Developer',template:'%s | Pritom Sarker'},
  description,
  alternates:siteUrl ? {canonical:siteUrl} : undefined,
  openGraph:{title:'Pritom Sarker | Python & Backend Developer',description,type:'website',images:['/opengraph-image']},
  twitter:{card:'summary_large_image'},
}
export default function RootLayout({children}: {children:React.ReactNode}) {
  return <html lang="en" className={GeistSans.variable+' '+GeistMono.variable}><body id="top">
    <a href="#main" className="skip-link">Skip to content</a><Nav/><main id="main">{children}</main><Footer/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJson({'@context':'https://schema.org','@type':'Person',name:profile.name,jobTitle:profile.role,url:siteUrl?.href,sameAs:[profile.github,profile.linkedin].filter(Boolean)})}}/>
  </body></html>
}