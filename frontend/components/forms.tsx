'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { contactEmail } from '@/lib/catalog';
import { useStore } from '@/lib/store';

export function ContactForm(){
  const [status,setStatus]=useState('');
  return <form className="stack-form" onSubmit={event=>{
    event.preventDefault();
    const fields=new FormData(event.currentTarget);
    const subject=String(fields.get('subject'));
    const body=String(fields.get('message'))+'\n\n'+fields.get('name')+' <'+fields.get('email')+'>';
    if(contactEmail){window.location.href='mailto:'+contactEmail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);setStatus('Your email draft is ready to send from your email app.');}
    else {localStorage.setItem('navnidhi-contact-draft', JSON.stringify({subject,body}));setStatus('Draft saved on this device. Contact delivery is still being set up.');}
  }}>
    <label>Name<input autoComplete="name" name="name" required maxLength={100}/></label>
    <label>Email<input type="email" autoComplete="email" name="email" required maxLength={200}/></label>
    <label>Subject<input name="subject" required maxLength={150}/></label>
    <label>Message<textarea required name="message" rows={5} maxLength={2000}/></label>
    <button className="button" type="submit">{contactEmail?'Open email draft':'Save message draft'}</button>
    {status&&<p role="status">{status}</p>}
  </form>;
}

export function AuthForm({register=false,style=false}:{register?:boolean;style?:boolean}){
  const router=useRouter();
  const signIn=useStore(s=>s.signIn);
  const [attempted,setAttempted]=useState(false);
  return <div className="panel auth-panel"><p className="muted">Try a preview account. Your profile and saved outfits are stored on this browser.</p>
    <form className="stack-form" onSubmit={event=>{
      event.preventDefault();
      if(attempted)return;
      const fields=new FormData(event.currentTarget);
      const email=String(fields.get('email')).trim().toLowerCase();
      const suppliedName=String(fields.get('name')||'').trim();
      signIn({name:suppliedName||email.split('@')[0],email});
      setAttempted(true);
      router.push(style?'/style-assistant':'/account');
    }}>
      {register&&<label>Full name<input autoComplete="name" name="name" required maxLength={100}/></label>}
      <label>Email<input name="email" type="email" autoComplete="email" required maxLength={200}/></label>
      <button className="button" type="submit" disabled={attempted}>{register?'Create preview account':'Continue to preview account'}</button>
    </form>
    <p className="auth-alternative">{register?'Already have an account?':'New to NAVNIDHI?'} <Link href={(register?'/login':'/register')+(style?'?from=style':'')}>{register?'Log in':'Create an account'}</Link></p>
  </div>;
}
