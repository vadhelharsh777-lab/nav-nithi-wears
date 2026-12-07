import Link from 'next/link';
import { PageIntro } from '@/components/catalog-ui';
export default function NotFound(){return <><PageIntro label="Page unavailable" title="We couldn’t find that page" description="Visit the collection to discover what’s available."/><div className="wrap section journal-teaser"><Link className="button" href="/shop">Explore the collection</Link></div></>;}
