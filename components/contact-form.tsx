'use client'
import {useState,type FormEvent} from 'react'
import {inquiry} from '@/lib/contact'
export function ContactForm() {
  const [busy,setBusy]=useState(false)
  const [result,setResult]=useState<{success:boolean;message:string}|null>(null)
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if(busy) return
    const form=event.currentTarget
    const data=inquiry.safeParse(Object.fromEntries(new FormData(form)))
    if(!data.success) {
      setResult({success:false,message:'Check your email and enter a message of at least 20 characters.'})
      return
    }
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
    } finally {setBusy(false)}
  }
  return <form className="contact-form" onSubmit={submit} aria-busy={busy}>
    <label>Name<input name="name" autoComplete="name" required minLength={2} maxLength={100}/></label>
    <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
    <label>Subject<input name="subject" required minLength={3} maxLength={140}/></label>
    <label>Message<textarea name="message" required minLength={20} maxLength={4000} aria-describedby="message-length"/></label>
    <p id="message-length">20 to 4,000 characters.</p>
    <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" maxLength={200}/></label>
    <button className="button primary" type="submit" disabled={busy}>{busy?'Sending…':'Send inquiry'}</button>
    {result && <p className={result.success?'success':'error'} role={result.success?'status':'alert'}>{result.message}</p>}
  </form>
}