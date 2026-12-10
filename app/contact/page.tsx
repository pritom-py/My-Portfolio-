import {PageHeading,ProfileLinks} from '@/components/ui'
import {ContactForm} from '@/components/contact-form'
import {profile} from '@/content/portfolio'
import {metadata as pageMetadata} from '@/lib/site'
export const metadata=pageMetadata('Contact','Contact Pritom Sarker about backend engineering, automation and applied AI.','/contact')
export const dynamic='force-dynamic'
export default function Contact() {
  const formEnabled=Boolean(process.env.CONTACT_API_URL && process.env.CONTACT_PROXY_SECRET)
  const hasChannel=Boolean(profile.email || profile.linkedin || profile.github)
  return <div className="shell interior"><PageHeading eyebrow="Contact" title="Let's Build Intelligent Solutions." description="I'm interested in backend engineering opportunities, Python development, automation projects and practical AI/ML applications."/>
    <div className="grid contact-grid">{formEnabled && <section className="panel"><h2>Send an inquiry</h2><ContactForm/></section>}
    {(hasChannel || !formEnabled) && <section className="panel"><h2>Get in touch</h2>{profile.location && <p>{profile.location}</p>}
      {profile.email && <p><a className="text-link" href={'mailto:'+profile.email}>{profile.email}</a></p>}
      {profile.linkedin && <p><a className="text-link" href={profile.linkedin}>LinkedIn</a></p>}
      <div className="actions"><ProfileLinks/></div>
      {!hasChannel && !formEnabled && <p>Contact details are currently unavailable.</p>}
    </section>}</div>
  </div>
}