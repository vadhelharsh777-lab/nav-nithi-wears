'use client';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { Plus } from 'lucide-react';

export const Accordion = AccordionPrimitive.Root;
export const AccordionItem = AccordionPrimitive.Item;

export function AccordionTrigger({children,...props}:React.ComponentProps<typeof AccordionPrimitive.Trigger>){
  return <AccordionPrimitive.Header>
    <AccordionPrimitive.Trigger {...props}>{children}<Plus size={18} aria-hidden="true" className="shrink-0 transition-transform"/></AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>;
}

export function AccordionContent({children,...props}:React.ComponentProps<typeof AccordionPrimitive.Content>){
  return <AccordionPrimitive.Content {...props}><div>{children}</div></AccordionPrimitive.Content>;
}
