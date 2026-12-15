'use client'

import {useRef,useState,type FormEvent} from 'react'
import {ArrowUpRight} from 'lucide-react'
import {inquiry} from '@/lib/contact'

const subjects = ['Job Opportunity','Project Inquiry','Backend Development','Automation','AI Integration','General Inquiry']

export function ContactForm({recipient,enabled}:{recipient:string;enabled:boolean}) {
  const submitting=useRef(false)
  const [busy,setBusy]=useState(false)
  const [result,setResult]=useState<{success:boolean;message:string}|null>(null)
  const [draft,setDraft]=useState<string>()
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if(submitting.current) return
    const form=event.currentTarget
    const data=inquiry.safeParse(Object.fromEntries(new FormData(form)))
    setDraft(undefined)
    if(!data.success) {
      setResult({success:false,message:'Enter your name and email, choose a subject, and write a message of at least 20 characters.'})
      return
    }
    if(!enabled) {
      setResult(null)
      const {name,email,message,subject}=data.data
      setDraft('mailto:'+recipient+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent('From '+name+' ('+email+')\n\n'+message))
      return
    }
    submitting.current=true
    setBusy(true)
    setResult(null)
    try {
      const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data.data)})
      if(response.ok) {
        form.reset()
        setResult({success:true,message:'Your inquiry was accepted for delivery.'})
      } else {
        setResult({success:false,message:response.status===429?'Please wait before sending another inquiry.':'Your inquiry could not be sent. Please try again later.'})
      }
    } catch {
      setResult({success:false,message:'The connection was interrupted. Please try again.'})
    } finally {submitting.current=false;setBusy(false)}
  }
  return <form className="contact-form" onSubmit={submit} aria-busy={busy} onChange={()=>{if(draft) setDraft(undefined)}}>
    <div className="grid contact-fields">
      <label>Your Name<input name="name" autoComplete="name" placeholder="Your name" required minLength={2} maxLength={100}/></label>
      <label>Your Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254}/></label>
    </div>
    <label>Subject<select name="subject" required defaultValue=""><option value="" disabled>Select a subject</option>{subjects.map(subject=><option key={subject}>{subject}</option>)}</select></label>
    <label>Your Message<textarea name="message" required minLength={20} maxLength={4000} aria-describedby="message-length" placeholder="Tell me about your project or opportunity."/></label>
    <p id="message-length" className="meta">20 to 4,000 characters.</p>
    <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" maxLength={200}/></label>
    <button className="button primary" type="submit" disabled={busy}>{busy?'Sending…':enabled?'Send Message':'Prepare Email'} <ArrowUpRight size={16} aria-hidden/></button>
    {!enabled && <p className="meta">Prepare a message to send from your email app.</p>}
    {draft && <p role="status"><a className="text-link" href={draft}>Open email draft <ArrowUpRight size={16} aria-hidden/></a></p>}
    {result && <p className={result.success?'success':'error'} role={result.success?'status':'alert'}>{result.message}</p>}
  </form>
}
