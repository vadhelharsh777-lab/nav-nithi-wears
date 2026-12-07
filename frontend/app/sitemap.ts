import type {MetadataRoute} from 'next';
import {products} from '@/lib/catalog';
export default function sitemap():MetadataRoute.Sitemap {
  const origin=process.env.NEXT_PUBLIC_SITE_URL;
  if(!origin)return [];
  return ['','/shop','/style-assistant','/journal','/wash-care','/faqs','/contact',...products.map(product=>'/shop/'+product.id)].map(path=>({url:new URL(path||'/',origin).href}));
}
