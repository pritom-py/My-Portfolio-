import type {Metadata} from 'next'
import {GeistSans} from 'geist/font/sans'
import {GeistMono} from 'geist/font/mono'
import {Nav} from '@/components/nav'
import {Footer} from '@/components/ui'
import {profile} from '@/content/portfolio'
import {publicSiteUrl,safeJson} from '@/lib/site'
import './globals.css'

const description=profile.introduction
export const metadata: Metadata = {
  metadataBase:publicSiteUrl,
  title:{default:profile.name+' | '+profile.role,template:'%s | Pritom Sarker'},
  description,
  alternates:{canonical:publicSiteUrl},
  openGraph:{title:profile.name+' | '+profile.role,description,type:'website',images:['/opengraph-image']},
  twitter:{card:'summary_large_image'},
}
export default function RootLayout({children}: {children:React.ReactNode}) {
  return <html lang="en" className={GeistSans.variable+' '+GeistMono.variable}><body id="top">
    <a href="#main" className="skip-link">Skip to content</a><Nav/><main id="main">{children}</main><Footer/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJson({'@context':'https://schema.org','@type':'Person',name:profile.name,jobTitle:profile.role,url:publicSiteUrl.href,sameAs:[profile.github,profile.linkedin].filter(Boolean)})}}/>
  </body></html>
}