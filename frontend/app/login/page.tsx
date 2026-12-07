import { PageIntro } from '@/components/catalog-ui';
import { AuthForm } from '@/components/forms';
export const metadata={title:'Log In',robots:{index:false,follow:true}};
export default async function Page({searchParams}:{searchParams:Promise<{from?:string}>}){const {from}=await searchParams;return <><PageIntro label="Your account" title="Welcome Back" description="Open your NAVNIDHI account and revisit saved looks."/><section className="wrap section narrow"><AuthForm style={from==='style'}/></section></>;}
