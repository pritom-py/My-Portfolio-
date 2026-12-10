import Link from 'next/link'
import {notFound} from 'next/navigation'
import {profile,publishedArticles} from '@/content/portfolio'
import {PageHeading} from '@/components/ui'
import {Markdown} from '@/components/markdown'
import {metadata as pageMetadata,safeJson} from '@/lib/site'
type Props={params:Promise<{slug:string}>}
export function generateStaticParams(){return publishedArticles.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props) {
  const {slug}=await params
  const item=publishedArticles.find(entry=>entry.slug===slug)
  return item ? pageMetadata(item.title,item.summary,'/blog/'+slug) : {}
}
export default async function Article({params}:Props) {
  const {slug}=await params
  const item=publishedArticles.find(entry=>entry.slug===slug)
  if(!item) notFound()
  const related=publishedArticles.filter(entry=>entry.slug!==slug&&entry.tags.some(tag=>item.tags.includes(tag)))
  return <div className="shell interior"><Link className="text-link" href="/blog">All articles</Link><PageHeading eyebrow="Technical writing" title={item.title} description={item.summary}/>
    <p><time dateTime={item.date}>{item.date}</time> · {Math.max(1,Math.ceil(item.markdown.trim().split(/\s+/).length/220))} min read</p>
    <Markdown source={item.markdown} contents/>
    {related.length>0 && <section className="section"><h2>Related articles</h2><ul>{related.map(article=><li key={article.slug}><Link className="text-link" href={'/blog/'+article.slug}>{article.title}</Link></li>)}</ul></section>}
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJson({'@context':'https://schema.org','@type':'BlogPosting',headline:item.title,description:item.summary,datePublished:item.date,author:{'@type':'Person',name:profile.name}})}}/>
  </div>
}