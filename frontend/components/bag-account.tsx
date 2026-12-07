'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Bookmark, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { imageFor, money, products, whatsapp } from '@/lib/catalog';
import { useStore } from '@/lib/store';
import { ProductCard } from './catalog-ui';

export function Bag(){
  const {bag,ready,quantity}=useStore();
  if(!ready)return <div className="skeleton" role="status" aria-label="Loading shopping bag"/>;
  const lines=bag.flatMap(line=>{const product=products.find(item=>item.id===line.id);return product?[{...line,product}]:[];});
  if(!lines.length)return <div className="empty"><div className="empty-illustration"><ShoppingBag size={40} strokeWidth={1}/></div><h2>Your bag is empty</h2><p>Explore the collection to find a piece you’ll love wearing.</p><Link className="button" href="/shop">Explore the collection <ArrowRight size={17}/></Link></div>;
  const subtotal=lines.reduce((sum,line)=>sum+line.quantity*line.product.price,0);
  const inquiry='Hello NAVNIDHI, I would like to ask about ordering these pieces:\n'+lines.map(line=>line.product.name+' ('+line.size+') × '+line.quantity).join('\n');
  return <div className="bag-grid"><section aria-label="Bag items">{lines.map(line=><article key={line.id+'-'+line.size} className="bag-line">
    <Link className="bag-photo" href={'/shop/'+line.id}><Image src={imageFor(line.product)} alt={line.product.name} fill sizes="100px"/></Link>
    <div><Link className="h3" href={'/shop/'+line.id}>{line.product.name}</Link><p className="muted">Size {line.size} · {money(line.product.price)}</p><div className="stepper"><button className="icon" aria-label={'Decrease '+line.product.name+' quantity'} onClick={()=>quantity(line.id,line.size,line.quantity-1)} disabled={line.quantity<=1}><Minus size={15}/></button><output aria-label="Quantity">{line.quantity}</output><button className="icon" aria-label={'Increase '+line.product.name+' quantity'} onClick={()=>quantity(line.id,line.size,line.quantity+1)} disabled={line.quantity>=20}><Plus size={15}/></button></div></div>
    <div className="bag-line-total"><strong>{money(line.product.price*line.quantity)}</strong><button className="icon" aria-label={'Remove '+line.product.name} onClick={()=>quantity(line.id,line.size,0)}><Trash2 size={16}/></button></div>
  </article>)}</section><aside className="panel bag-summary"><h2>Bag Summary</h2><p><span>Subtotal</span><strong>{money(subtotal)}</strong></p><Link className="button" href={whatsapp?whatsapp+'?text='+encodeURIComponent(inquiry):'/contact'}>Enquire about your order <ArrowRight size={17}/></Link><Link className="text-link" href="/shop">Continue shopping</Link></aside></div>;
}
export function Account(){
  const {ready,profile,saved,signOut}=useStore();
  if(!ready)return <div className="skeleton" role="status" aria-label="Loading account"/>;
  if(!profile)return <div className="empty"><Bookmark size={36}/><h2>Open your account</h2><p>Log in to view your saved styling recommendations.</p><Link className="button" href="/login">Log in</Link></div>;
  const looks=products.filter(product=>saved[profile.email]?.includes(product.id)).sort((a,b)=>saved[profile.email].indexOf(a.id)-saved[profile.email].indexOf(b.id));
  return <>
    <div className="section-heading"><div><h2>Hello, {profile.name}</h2><p className="muted">{profile.email}</p></div><button className="button outline" onClick={signOut}>Sign out</button></div>
    <h3 className="h3">Saved recommendations</h3>
    {looks.length?<div className="product-grid shop-grid related">{looks.map(product=><ProductCard key={product.id} product={product}/>)}</div>:<div className="empty"><Bookmark size={36}/><h2>Find your personal edit</h2><p>Take the Style Assistant quiz and save your results here.</p><Link className="button" href="/style-assistant">Open the Style Assistant</Link></div>}
  </>;
}
