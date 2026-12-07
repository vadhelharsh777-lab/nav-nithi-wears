import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { imageFor, money, type Product } from '@/lib/catalog';

export function ProductCard({product}:{product:Product}){
  return <article className="product-card">
    <Link href={'/shop/'+product.id} className="product-link">
      <div className="product-photo"><Image src={imageFor(product)} alt={product.name} fill sizes="(max-width: 560px) 48vw, (max-width: 900px) 32vw, 25vw"/><span className="product-arrow"><ArrowUpRight size={18}/></span></div>
      <div className="product-info"><div><h3>{product.name}</h3><p>{product.fabric} · {product.category}</p></div><span>{money(product.price)}</span></div>
    </Link>
  </article>;
}
export function PageIntro({label,title,description}:{label:string;title:string;description:string}){
  return <section className="page-intro"><div className="wrap"><p className="eyebrow">{label}</p><h1>{title}</h1><p>{description}</p></div></section>;
}
