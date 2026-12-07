import { PageIntro } from '@/components/catalog-ui';
import { Shop } from '@/components/shop';
import { categories } from '@/lib/catalog';

export const metadata = {title:'Shop the Collection'};
export default async function Page({searchParams}:{searchParams:Promise<{q?:string|string[];category?:string|string[]}>}){
  const {q,category}=await searchParams;
  const search=typeof q==='string'?q.trim():'';
  const collection=typeof category==='string'&&categories.includes(category)?category:'';
  return <><PageIntro label="The collection" title={collection||'Shop the Collection'} description="Explore Indian silhouettes in cotton, linen, silk and handloom."/><Shop key={JSON.stringify([search,collection])} search={search} collection={collection}/></>;
}
