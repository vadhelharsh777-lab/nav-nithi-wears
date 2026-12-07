import type {Metadata} from 'next';
import { Shell } from '@/components/shell';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import './globals.css';

export const metadata:Metadata={
  metadataBase:process.env.NEXT_PUBLIC_SITE_URL?new URL(process.env.NEXT_PUBLIC_SITE_URL):undefined,
  title:{default:'NAVNIDHI | Elegance in Simplicity',template:'%s | NAVNIDHI'},
  description:'Discover NAVNIDHI’s Indian ethnic wear in cotton, linen, silk and handloom. Timeless kurtas, kurta sets, trousers and sarees.',
  openGraph:{type:'website',title:'NAVNIDHI · Elegance in Simplicity',description:'Timeless Indian wear in natural fabrics.',images:['/images/hero.webp']},
};
export default function Layout({children}:{children:React.ReactNode}){
  return <html lang="en" suppressHydrationWarning><body><Shell>{children}</Shell></body></html>;
}
