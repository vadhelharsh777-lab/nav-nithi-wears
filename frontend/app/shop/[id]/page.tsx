import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductCard } from '@/components/catalog-ui';
import { ProductDetail } from '@/components/product-detail';
import { imageFor, products } from '@/lib/catalog';

type Props={params:Promise<{id:string}>};
export function generateStaticParams(){return products.map(({id})=>({id}));}
export async function generateMetadata({params}:Props){
  const {id}=await params;
  const product=products.find(item=>item.id===id);
  return product?{title:product.name,description:product.description,openGraph:{images:[imageFor(product)]}}:{};
}
export default async function Page({params}:Props){
  const {id}=await params;
  const product=products.find(item=>item.id===id);
  if(!product)notFound();
  const related=products.filter(item=>item.id!==id).sort((a,b)=>Number(b.category===product.category)-Number(a.category===product.category)).slice(0,4);
  return <div className="wrap section detail-wrap"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/shop">Shop</Link> / <span aria-current="page">{product.name}</span></nav><ProductDetail product={product}/>
    <section className="section"><p className="eyebrow">More to explore</p><h2>You may also like</h2><div className="product-grid related">{related.map(item=><ProductCard key={item.id} product={item}/>)}</div></section>
  </div>;
}
