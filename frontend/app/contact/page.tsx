import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { PageIntro } from '@/components/catalog-ui';
import { ContactForm } from '@/components/forms';
import { instagram, whatsapp } from '@/lib/catalog';
export const metadata={title:'Contact'};
export default function Page(){return <><PageIntro label="Customer care" title="Get in Touch" description="Ask us about sizing, fabrics or a piece you have in mind."/><div className="wrap section contact-grid"><section className="panel contact-info"><h2>The Atelier</h2>
<div className="contact-line"><MapPin size={20}/><div><h3>India</h3><p>Studio address pending publication.</p></div></div>
<div id="whatsapp" className="contact-line"><MessageCircle size={20}/><div><h3>WhatsApp</h3>{whatsapp?<a className="text-link" href={whatsapp}>Chat with us</a>:<p>WhatsApp details are pending publication.</p>}</div></div>
<div className="contact-line"><Instagram size={20}/><div><h3>Instagram</h3>{instagram?<a className="text-link" href={instagram}>Find us on Instagram</a>:<p>Instagram details are pending publication.</p>}</div></div>
</section><section className="panel"><h2>Write to us</h2><ContactForm/></section></div></>;}
