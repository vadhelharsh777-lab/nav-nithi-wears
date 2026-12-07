import { PageIntro } from '@/components/catalog-ui';
import { Faqs } from '@/components/faqs';
export const metadata={title:'FAQs'};
export default function Page(){return <><PageIntro label="Customer care" title="Frequently Asked Questions" description="Help with fabrics, sizing, garment care and orders."/><section className="wrap section narrow"><Faqs/></section></>;}
