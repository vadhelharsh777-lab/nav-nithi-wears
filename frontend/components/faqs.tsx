'use client';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './ui/accordion';
import Link from 'next/link';
const items=[
  ['Which fabrics do you use?',<>The collection includes cotton, linen, silk and handloom fabrics. Each product page lists its fabric.</>],
  ['Do your garments have pockets?',<>Many kurtas, sets and trousers have functional pockets. Look for pocket details in the product description.</>],
  ['How should I choose my size?',<>Check the available sizes on the product page. You can also try the <Link href="/style-assistant">Style Assistant</Link> or <Link href="/contact">ask us about a garment</Link>.</>],
  ['How should I wash my garment?',<>Follow the care label and check the <Link href="/wash-care">wash care guide</Link> for advice by fabric.</>],
  ['How can I ask about shipping or returns?',<>Send us the garment name and delivery postcode through the <Link href="/contact">contact page</Link> for help.</>],
];
export function Faqs(){
  return <Accordion className="accordion" type="single" collapsible>
    {items.map(([question,answer],i)=><AccordionItem key={i} value={String(i)}>
      <AccordionTrigger>{question}</AccordionTrigger>
      <AccordionContent>{answer}</AccordionContent>
    </AccordionItem>)}
  </Accordion>;
}
