import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Clock3, Feather, Leaf, Shirt, Sprout } from 'lucide-react';
import { ProductCard } from '@/components/catalog-ui';
import { Reviews } from '@/components/reviews';
import { products } from '@/lib/catalog';

const values=[
  [Leaf,'Natural fabrics','Cotton, linen, silk and handloom.'],
  [Shirt,'Functional pockets','Space for the things you carry.'],
  [Feather,'Comfort fit','Easy silhouettes that move with you.'],
  [Sprout,'Mindfully made','An emphasis on ethical, sustainable making.'],
  [Clock3,'Timeless design','Pieces to wear on repeat.'],
] as const;

export default function Home(){
  return <>
    <section className="hero">
      <Image className="hero-image" src="/images/hero.webp" alt="Natural-fabric kurtas in warm neutrals on a wooden clothing rack" fill priority sizes="100vw"/>
      <div className="hero-shade"/>
      <div className="wrap hero-content">
        <p className="eyebrow"><span/> THE NATURAL COLLECTION</p>
        <h1>Elegance in<br/><em>Simplicity</em></h1>
        <p>Timeless Indian wear in natural fabrics.<br/>Thoughtfully made for the way you live.</p>
        <div className="hero-ctas"><Link className="button cream-button" href="/shop">Explore the collection <ArrowRight size={17}/></Link><Link className="button glass-button" href="/style-assistant">Find your style</Link></div>
      </div>
      <div className="wrap hero-bottom"><a href="#new-arrivals"><ArrowDown size={15}/> Discover NAVNIDHI</a></div>
    </section>
    <section id="new-arrivals" className="wrap section arrivals">
      <div className="section-heading"><div><p className="eyebrow">Fresh from the atelier</p><h2>New Arrivals</h2></div><Link className="text-link" href="/shop">View all pieces <ArrowRight size={18}/></Link></div>
      <div className="product-grid">{products.slice(0,4).map(product=><ProductCard key={product.id} product={product}/>)}</div>
    </section>
    <section className="heritage split feature-band">
      <div className="split-image"><Image src="/images/heritage.webp" alt="Layers of handloom fabric and a wooden thread spool" fill sizes="(max-width:760px) 100vw, 50vw"/></div>
      <div className="split-copy"><p className="eyebrow">Our heritage</p><h2>Rooted in<br/><em>the everyday.</em></h2><p>Dr. Nidhi Patel and Dr. Jayesh Ghadiya founded NAVNIDHI with a simple idea. Indian clothes can be as comfortable as they are beautiful. Natural textiles and practical details make each piece easy to come back to.</p><Link className="text-link" href="/journal#our-story">Read our story <ArrowRight size={17}/></Link></div>
    </section>
    <section className="wrap section difference"><p className="eyebrow">Thoughtful by design</p><h2>The NAVNIDHI Difference</h2><div className="value-grid">{values.map(([Icon,title,description])=><div key={title}><Icon size={24} strokeWidth={1.4}/><h3>{title}</h3><p>{description}</p></div>)}</div></section>
    <section className="wrap section style-section"><div className="split feature-band style-band"><div className="split-copy"><p className="eyebrow">The Style Assistant</p><h2>Find your<br/><em>perfect fit.</em></h2><p>Tell us about your proportions, favourite colours and where you’re headed. We’ll suggest pieces from the collection to try.</p><Link className="button" href="/style-assistant">Start the style quiz <ArrowRight size={17}/></Link></div><div className="split-image"><Image src="/images/styling.webp" alt="Woman in a linen kurta standing in a sunlit arched doorway" fill sizes="(max-width:760px) 100vw, 50vw"/></div></div></section>
    <Reviews/>
    <section className="wrap section journal-teaser"><p className="eyebrow">The Journal</p><h2>Stories in Cloth</h2><p>Read about the fabrics, techniques and everyday rituals behind the collection.</p><Link className="text-link" href="/journal">Read the Journal <ArrowRight size={17}/></Link></section>
  </>;
}
