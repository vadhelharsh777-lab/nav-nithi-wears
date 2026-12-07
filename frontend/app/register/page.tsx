import { PageIntro } from '@/components/catalog-ui';
import { AuthForm } from '@/components/forms';
export const metadata={title:'Create Account',robots:{index:false,follow:true}};
export default async function Page({searchParams}:{searchParams:Promise<{from?:string}>}){const {from}=await searchParams;return <><PageIntro label="Your account" title="Create an Account" description="Keep your favourite Style Assistant recommendations close."/><section className="wrap section narrow"><AuthForm register style={from==='style'}/></section></>;}
