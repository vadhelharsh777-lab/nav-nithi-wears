import { PageIntro } from '@/components/catalog-ui';
import { Account } from '@/components/bag-account';
export const metadata={title:'Your Account',robots:{index:false,follow:true}};
export default function Page(){return <><PageIntro label="Your NAVNIDHI" title="Your Account" description="Find your profile and saved style recommendations."/><section className="wrap section"><Account/></section></>;}
