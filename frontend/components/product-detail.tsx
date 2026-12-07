'use client';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Box, Check, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { imageFor, money, type Product } from '@/lib/catalog';
import { useStore } from '@/lib/store';

const Viewer=dynamic(()=>import('./viewer'),{ssr:false,loading:()=> <div role="status" className="skeleton preview"/>});
export function ProductDetail({product}:{product:Product}){
  const [size,setSize]=useState(product.sizes.length===1?product.sizes[0]:'');
  const [quantity,setQuantity]=useState(1);
  const [view,setView]=useState('full');
  const [added,setAdded]=useState(false);
  const add=useStore(state=>state.add);
  const delicate=['Silk','Handloom'].includes(product.fabric);
  return <div className="detail-grid">
    <div><div className={'detail-photo '+(view==='detail'?'zoomed':'')}>
      {view==='3d'?<Viewer product={product}/>:<Image src={imageFor(product)} alt={view==='detail'?'Detail of '+product.name:product.name} fill priority sizes="(max-width:760px) 100vw, 50vw"/>}
    </div><div className="gallery-tabs" aria-label="Gallery views"><button className="button outline" aria-pressed={view==='full'} onClick={()=>setView('full')}>Full look</button><button className="button outline" aria-pressed={view==='detail'} onClick={()=>setView('detail')}>Detail crop</button><button className="button outline" aria-pressed={view==='3d'} onClick={()=>setView('3d')}><Box size={16}/> 3D silhouette</button></div></div>
    <div className="detail-info"><p className="eyebrow">{product.fabric} · {product.category}</p><h1>{product.name}</h1><p className="detail-price">{money(product.price)}</p><p className="muted">{product.description}</p>
      <form onSubmit={e=>{e.preventDefault();if(!size)return;add({id:product.id,size,quantity});setAdded(true);}}>
        <fieldset><legend>Size</legend><div className="size-grid">{product.sizes.map(option=><label className="choice" key={option}><input type="radio" name="size" value={option} checked={size===option} onChange={()=>{setSize(option);setAdded(false);}} required/><span>{option}</span></label>)}</div></fieldset>
        <div className="purchase"><div className="stepper"><button className="icon" type="button" disabled={quantity<=1} aria-label="Decrease quantity" onClick={()=>{setQuantity(quantity-1);setAdded(false);}}><Minus size={16}/></button><output aria-label="Quantity">{quantity}</output><button className="icon" type="button" disabled={quantity>=20} aria-label="Increase quantity" onClick={()=>{setQuantity(quantity+1);setAdded(false);}}><Plus size={16}/></button></div><button type="submit" className="button">Add to bag</button></div>
      </form>
      {added&&<p role="status" className="feedback"><Check size={17}/> Added to your bag. <Link href="/cart">View bag</Link></p>}
      <details open><summary>Fabric &amp; fit</summary><p>{product.fabric}. {product.category==='Sarees'?'Draped silhouette.':'Designed for an easy fit.'}</p></details>
      <details><summary>Care instructions</summary><p>{delicate?'Dry clean with a specialist familiar with delicate Indian textiles.':'Wash cold with a mild detergent and dry in the shade.'} <Link href="/wash-care">See the care guide.</Link></p></details>
    </div>
  </div>;
}
