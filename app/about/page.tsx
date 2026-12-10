import Image from 'next/image'
import {ContactCallout,PageHeading,ProfileLinks} from '@/components/ui'
import {profile,principles,education,experience} from '@/content/portfolio'
import {metadata as pageMetadata} from '@/lib/site'
import Link from 'next/link'
export const metadata=pageMetadata('About','Pritom Sarker’s engineering interests and principles.','/about')
export default function About() {
  return <div className="shell interior"><PageHeading eyebrow="About" title="A backend developer with a curiosity for intelligence." description={profile.introduction}/>
    {profile.photo && <Image src={profile.photo} alt={profile.name} width={320} height={320}/>}
    <div className="grid section">{principles.map(([title,summary])=><article className="panel" key={title}><h2>{title}</h2><p>{summary}</p></article>)}</div>
    <section className="prose"><h2>Current interests</h2><p>I’m interested in designing APIs around clear service contracts, modeling business data, and applying machine learning and automation to practical workflows.</p>
    {(experience.length+education.length)>0 && <Link className="text-link" href="/experience">Experience and education</Link>}</section>
    <div className="actions"><ProfileLinks/></div><ContactCallout/>
  </div>
}