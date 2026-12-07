import { Flower2, Shirt, Sparkles } from 'lucide-react';
import { PageIntro } from '@/components/catalog-ui';
export const metadata={title:'Wash Care'};
const cards=[
  {icon:Shirt,title:'Linen & Cotton',tips:['Wash cold on a gentle cycle with similar colours.','Use a mild detergent and skip bleach.','Dry in the shade. Press linen while slightly damp if desired.']},
  {icon:Flower2,title:'Silk & Handlooms',tips:['Follow the garment label and use a specialist cleaner where indicated.','Air in the shade after wearing and avoid prolonged direct sun.','Store folded in a breathable cotton bag.']},
  {icon:Sparkles,title:'Bespoke Embroidery',tips:['Use the care instructions supplied with your garment.','Avoid soaking, wringing and direct heat on embroidery.','Store flat or fold loosely with clean tissue between layers.']},
];
export default function Page(){return <><PageIntro label="The care guide" title="Wash Care" description="Simple ways to care for natural fibres and the details that make each piece yours."/><div className="wrap section care-grid">{cards.map(({icon:Icon,title,tips})=><article className="panel care-card" key={title}><Icon size={28} strokeWidth={1.3}/><h2>{title}</h2><ul>{tips.map(tip=><li key={tip}>{tip}</li>)}</ul></article>)}</div></>;}
