import { PageIntro } from '@/components/catalog-ui';
import { Bag } from '@/components/bag-account';
export const metadata={title:'Shopping Bag',robots:{index:false,follow:true}};
export default function Page(){return <><PageIntro label="Your selections" title="Shopping Bag" description="Review the pieces you’ve chosen."/><section className="wrap section"><Bag/></section></>;}
