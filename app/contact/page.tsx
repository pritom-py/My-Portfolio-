import {Mail,MapPin,MessageCircle,Phone,UserRound} from 'lucide-react'
import {PageHeading} from '@/components/ui'
import {ContactForm} from '@/components/contact-form'
import {ResumeLinks,SocialLinks,whatsapp} from '@/components/portfolio-design'
import {profile} from '@/content/portfolio'
import {metadata as pageMetadata} from '@/lib/site'

export const metadata=pageMetadata('Contact','Contact Pritom Sarker about backend engineering, automation and applied AI.','/contact')
export const dynamic='force-dynamic'

export default function Contact() {
  const formEnabled=Boolean(process.env.CONTACT_API_URL && process.env.CONTACT_PROXY_SECRET)
  return <div className="shell interior">
    <PageHeading eyebrow="Get In Touch" title="Let’s Work Together." description="Have a project in mind or want to discuss an opportunity? Get in touch about backend development, automation and AI integration." kind="contact"/>
    <div className="contact-grid">
      <section aria-labelledby="contact-details-title">
        <h2 id="contact-details-title" className="sr-only">Contact details</h2>
        <dl className="contact-details">
          <div><span className="icon-tile"><UserRound size={20} aria-hidden/></span><div><dt>{profile.name}</dt><dd>{profile.role}</dd></div></div>
          <div><span className="icon-tile"><Mail size={20} aria-hidden/></span><div><dt>Email</dt><dd><a href={'mailto:'+profile.email}>{profile.email}</a></dd></div></div>
          {profile.phone && <div><span className="icon-tile"><Phone size={20} aria-hidden/></span><div><dt>Phone</dt><dd><a href={'tel:'+profile.phone}>{profile.phone}</a></dd></div></div>}
          <div><span className="icon-tile"><MapPin size={20} aria-hidden/></span><div><dt>Location</dt><dd>{profile.location}</dd></div></div>
        </dl>
        {whatsapp && <a className="whatsapp-card" href={whatsapp}><MessageCircle size={25} aria-hidden/><span><strong>WhatsApp — Click to Chat</strong><span>{profile.phone}</span></span></a>}
        <SocialLinks/>
        <div className="actions"><ResumeLinks downloadLabel="Download CV"/></div>
      </section>
      <section className="panel contact-form-panel"><h2>Send Me a Message</h2><ContactForm recipient={profile.email} enabled={formEnabled}/></section>
    </div>
  </div>
}
