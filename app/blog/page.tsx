import Link from 'next/link'
import {publishedArticles} from '@/content/portfolio'
import {PageHeading} from '@/components/ui'
import {metadata as pageMetadata} from '@/lib/site'
export const metadata={...pageMetadata('Technical writing','Articles on Python, backend systems and applied AI.','/blog'),robots:{index:publishedArticles.length>0}}
export default function Blog() {
  return <div className="shell interior"><PageHeading eyebrow="Writing" title="Technical articles."/>
    {publishedArticles.length ? <div className="grid">{publishedArticles.map(item=><article className="panel" key={item.slug}><time dateTime={item.date}>{item.date}</time><h2><Link href={'/blog/'+item.slug}>{item.title}</Link></h2><p>{item.summary}</p></article>)}</div> : <p>No articles have been published.</p>}
  </div>
}