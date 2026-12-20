'use client';
import { FormEvent, useState } from 'react';
const topics=['Economy tuning','Tycoon layout','Simulator loops'];
export function NewsletterSignup(){
 const [email,setEmail]=useState('');const [selected,setSelected]=useState<string[]>([]);const [status,setStatus]=useState('idle');const [message,setMessage]=useState('');
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();const honey=String(new FormData(e.currentTarget).get('honey')||'');setStatus('loading');setMessage('');try{const res=await fetch('/api/newsletter',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email,topics:selected,honey})});const data=await res.json();if(!res.ok)throw new Error(data.error||'Could not add you right now.');setStatus('success');setMessage('You’re on the list. The next issue will land in your inbox.');setEmail('');}catch(err){setStatus('error');setMessage(err instanceof Error?err.message:'Could not add you right now.');}}
 return <form className="newsletter-form" onSubmit={submit} noValidate>
  <label className="field"><span className="honeypot" aria-hidden="true">Leave this field empty<input tabIndex={-1} autoComplete="off" name="honey" value="" readOnly /></span><span className="sr-only">Email address</span><input type="email" autoComplete="email" required maxLength={254} value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" aria-label="Email address" aria-describedby="newsletter-message" /></label>
  <button type="submit" disabled={status==='loading'}>{status==='loading'?'Joining…':'Get the next issue'} <span aria-hidden="true">→</span></button>
  <div className="consent">{topics.map((topic)=><label key={topic}><input type="checkbox" checked={selected.includes(topic)} onChange={(e)=>setSelected(e.target.checked?[...selected,topic]:selected.filter((v)=>v!==topic))}/>{topic}</label>)}</div>
  <p id="newsletter-message" className="form-message" aria-live="polite">{message}</p>
 </form>
}
