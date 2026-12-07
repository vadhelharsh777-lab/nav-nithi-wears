import { PageIntro } from '@/components/catalog-ui';
import { Quiz } from '@/components/quiz';

export const metadata={title:'Style Assistant',description:'Find NAVNIDHI pieces based on your proportions, colour preferences and occasion.'};
export default function Page(){return <><PageIntro label="Personal styling" title="The Style Assistant" description="Find pieces that suit your proportions, palette and plans."/><Quiz/></>;}
