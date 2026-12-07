'use client';
import * as Dialog from '@radix-ui/react-dialog';
import { SearchX, SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';
import { categories, fabrics, money, occasions, products, sizes } from '@/lib/catalog';
import { ProductCard } from './catalog-ui';

const options={Category:categories,Fabric:fabrics,Occasion:occasions,Size:[...sizes,'One size']};
type Group=keyof typeof options;
const limit=Math.max(...products.map(product=>product.price));

export function Shop({search,collection}:{search:string;collection:string}){
  const [filters,setFilters]=useState<Partial<Record<Group,string[]>>>(collection?{Category:[collection]}:{});
  const [price,setPrice]=useState(limit);
  const [sort,setSort]=useState('new');
  const [query,setQuery]=useState(search);
  const [drawer,setDrawer]=useState(false);
  const groups=Object.keys(options) as Group[];
  const results=products.filter(product=>{
    const attributes={Category:[product.category],Fabric:[product.fabric],Occasion:product.occasions,Size:product.sizes};
    return product.price<=price
      && [product.name,product.category,product.fabric,...product.occasions].join(' ').toLowerCase().includes(query.toLowerCase())
      && groups.every(group=>!filters[group]?.length||filters[group].some(value=>attributes[group].includes(value)));
  });
  if(sort==='low')results.sort((a,b)=>a.price-b.price);
  if(sort==='high')results.sort((a,b)=>b.price-a.price);
  if(sort==='name')results.sort((a,b)=>a.name.localeCompare(b.name));
  const clear=()=>{setFilters({});setPrice(limit);setQuery('');};
  const panel=(prefix:string)=><div className="filters"><header><h2>Filters</h2><button className="plain" onClick={clear}>Clear all</button></header>
    {groups.map(group=><fieldset key={group}><legend>{group}</legend>{options[group].map(value=><label className="check" key={value}><input type="checkbox" checked={Boolean(filters[group]?.includes(value))} onChange={({target})=>setFilters(current=>({...current,[group]:target.checked?[...(current[group]||[]),value]:(current[group]||[]).filter(item=>item!==value)}))}/>{value}</label>)}</fieldset>)}
    <fieldset><legend>Price</legend><label htmlFor={prefix+'-price'}>Up to {money(price)}</label><input id={prefix+'-price'} type="range" min={1000} max={limit} step={10} value={price} onChange={e=>setPrice(e.target.valueAsNumber)}/></fieldset>
  </div>;
  return <div className="wrap shop-layout section">
    <aside className="desktop-filters">{panel('desktop')}</aside>
    <section aria-label="Product results">
      <div className="shop-toolbar"><button className="button outline mobile-filters" onClick={()=>setDrawer(true)}><SlidersHorizontal size={16}/> Filters</button><p aria-live="polite">{results.length} {results.length===1?'piece':'pieces'}{query&&<> for “{query}” <button className="plain" onClick={()=>setQuery('')}>Clear search</button></>}</p><label>Sort by <select aria-label="Sort by" value={sort} onChange={e=>setSort(e.target.value)}><option value="new">New arrivals</option><option value="low">Price low to high</option><option value="high">Price high to low</option><option value="name">Name A–Z</option></select></label></div>
      {results.length?<div className="product-grid shop-grid">{results.map(product=><ProductCard key={product.id} product={product}/>)}</div>:<div className="empty"><SearchX size={38}/><h2>No matching pieces</h2><p>Try changing your filters or search.</p><button className="button" onClick={clear}>Clear filters</button></div>}
    </section>
    <Dialog.Root open={drawer} onOpenChange={setDrawer}><Dialog.Portal><Dialog.Overlay className="overlay"/><Dialog.Content className="drawer"><Dialog.Title className="sr-only">Collection filters</Dialog.Title><Dialog.Description className="sr-only">Narrow the collection by garment, fabric, occasion, size and price.</Dialog.Description><Dialog.Close className="icon dialog-close" aria-label="Close filters"><X/></Dialog.Close>{panel('mobile')}<Dialog.Close className="button">Show {results.length} {results.length===1?'piece':'pieces'}</Dialog.Close></Dialog.Content></Dialog.Portal></Dialog.Root>
  </div>;
}
