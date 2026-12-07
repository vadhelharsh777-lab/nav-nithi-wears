import Image from 'next/image';
import { PageIntro } from '@/components/catalog-ui';
export const metadata={title:'The Journal'};
const articles=[
  {id:'our-story',label:'From the founders',title:'Rooted in the everyday',image:'heritage',alt:'Natural woven textiles folded in the studio',text:'Dr. Nidhi Patel and Dr. Jayesh Ghadiya founded NAVNIDHI around the clothes they wanted to wear every day. Their starting points were natural fabric, an easy fit and pockets deep enough to be useful. The collection follows those ideas through simple kurtas, coordinated sets, trousers and sarees.'},
  {id:'linen',label:'Fabric notes',title:'Living with linen',image:'styling',alt:'Linen kurta in warm afternoon light',text:'Linen’s open weave feels breathable on warm days. Its characteristic creases soften with wear and give it an easy finish. A cold gentle wash and a shady place to dry are usually all it needs.'},
];
export default function Page(){return <><PageIntro label="Notes from the atelier" title="The NAVNIDHI Journal" description="Fabric stories, care rituals and ideas for getting dressed."/><div className="wrap section editorial-grid">{articles.map(article=><article key={article.id} id={article.id}><div className="editorial-photo"><Image fill src={'/images/'+article.image+'.webp'} alt={article.alt} sizes="(max-width:760px) 100vw, 50vw"/></div><p className="eyebrow">{article.label}</p><h2>{article.title}</h2><p className="muted">{article.text}</p></article>)}</div></>;}
