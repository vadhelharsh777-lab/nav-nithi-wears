'use client';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, Instagram, Menu, MessageCircle, Moon, Search, ShoppingBag, Sun, UserRound, X } from 'lucide-react';
import { ThemeProvider, useTheme } from 'next-themes';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { categories, instagram, whatsapp } from '@/lib/catalog';
import { hydrateStore, useStore } from '@/lib/store';

const links = [['Home','/'],['Shop','/shop'],['Style Assistant','/style-assistant'],['Journal','/journal'],['Wash Care','/wash-care'],['FAQs','/faqs'],['Contact','/contact']];
export function Logo(){return <Link className="wordmark" href="/">NAVNIDHI<span>Elegance in Simplicity</span></Link>;}
function ThemeToggle(){
  const {resolvedTheme,setTheme}=useTheme();
  return <button type="button" className="icon theme" aria-label="Toggle light and dark mode" onClick={()=>setTheme(resolvedTheme==='dark'?'light':'dark')}><Moon className="moon"/><Sun className="sun"/></button>;
}
function Header(){
  const path=usePathname();
  const router=useRouter();
  const [open,setOpen]=useState<'menu'|'search'|null>(null);
  const ready=useStore(s=>s.ready);
  const count=useStore(s=>s.bag.reduce((sum,line)=>sum+line.quantity,0));
  const profile=useStore(s=>s.profile);
  const current=(href:string)=>href==='/'?path==='/':path.startsWith(href);
  return <header className="site-header">
    <div className="announcement">Natural fabrics. Thoughtful details. <span>Timeless Indian wear.</span></div>
    <div className="nav-frame wrap">
      <button type="button" className="icon mobile-menu" aria-label="Open menu" onClick={()=>setOpen('menu')}><Menu/></button>
      <Logo/>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label,href])=><Link aria-current={current(href)?'page':undefined} key={href} href={href}>{label}</Link>)}</nav>
      <div className="nav-actions">
        <button type="button" className="icon" aria-label="Search products" onClick={()=>setOpen('search')}><Search/></button>
        <ThemeToggle/>
        <Link className="icon account-icon" href={ready&&profile?'/account':'/login'} aria-label={ready&&profile?'Account':'Log in'}><UserRound/></Link>
        <Link className="icon bag-icon" href="/cart" aria-label={`Shopping bag, ${ready?count:0} items`}><ShoppingBag/><span>{ready?count:0}</span></Link>
      </div>
    </div>
    <Dialog.Root open={open!==null} onOpenChange={value=>{if(!value)setOpen(null);}}>
      <Dialog.Portal><Dialog.Overlay className="overlay"/><Dialog.Content className="dialog">
        <Dialog.Title className="h3">{open==='search'?'Search the collection':'Explore NAVNIDHI'}</Dialog.Title>
        <Dialog.Description className="muted">{open==='search'?'Look up a garment, fabric or collection.':'Find collections, styling and care.'}</Dialog.Description>
        <Dialog.Close className="icon dialog-close" aria-label="Close"><X/></Dialog.Close>
        {open==='search'?<form className="search-form" onSubmit={e=>{e.preventDefault();const q=String(new FormData(e.currentTarget).get('q')).trim();setOpen(null);router.push(q?'/shop?q='+encodeURIComponent(q):'/shop');}}><input name="q" aria-label="Search terms" placeholder="Try linen or sarees" autoComplete="off"/><button className="button" type="submit">Search</button></form>:<nav className="mobile-links" aria-label="Mobile navigation">{[...links,['Account',ready&&profile?'/account':'/login']].map(([label,href])=><Link key={label} href={href} onClick={()=>setOpen(null)}>{label}<ArrowRight size={16}/></Link>)}</nav>}
      </Dialog.Content></Dialog.Portal>
    </Dialog.Root>
  </header>;
}
function Footer(){
  const [subscribed,setSubscribed]=useState(false);
  return <footer className="footer"><div className="wrap">
    <div className="footer-grid">
      <div><Logo/><p>Indian clothing in natural fabrics, designed for the way you live.</p><div className="socials">{instagram&&<a className="icon" href={instagram} aria-label="Instagram"><Instagram/></a>}<Link className="icon" href={whatsapp||'/contact'} aria-label="Contact NAVNIDHI"><MessageCircle/></Link></div></div>
      <div><h2>Collections</h2>{categories.map(category=><Link key={category} href={'/shop?category='+encodeURIComponent(category)}>{category}</Link>)}</div>
      <div><h2>Information</h2>{links.slice(2).map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</div>
      <div><h2>The NAVNIDHI Letter</h2><p>New collections, fabric stories and thoughtful styling.</p><form className="newsletter" onSubmit={e=>{e.preventDefault();localStorage.setItem('navnidhi-newsletter-interest',String(new FormData(e.currentTarget).get('email')));setSubscribed(true);}}>
      <input aria-label="Newsletter email" type="email" name="email" placeholder="Your email address" required/><button aria-label="Save newsletter interest" className="icon" type="submit"><ArrowRight/></button></form>{subscribed&&<p role="status">Newsletter interest saved on this device.</p>}</div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} NAVNIDHI</span><span>Designed in India</span></div>
  </div></footer>;
}
export function Shell({children}:{children:React.ReactNode}){
  const path=usePathname();
  useEffect(hydrateStore,[]);
  return <ThemeProvider attribute="class" defaultTheme="light" enableSystem><MotionConfig reducedMotion="user">
    <a className="skip" href="#main">Skip to content</a><Header/>
    <motion.main id="main" tabIndex={-1} key={path} initial={{opacity:.84}} animate={{opacity:1}} transition={{duration:.2}}>{children}</motion.main>
    <Footer/>
    <Link className="whatsapp" href={whatsapp||'/contact#whatsapp'} aria-label="Contact NAVNIDHI on WhatsApp"><MessageCircle size={23}/></Link>
  </MotionConfig></ThemeProvider>;
}
