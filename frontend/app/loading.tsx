import { Skeleton } from '@/components/ui/skeleton';
export default function Loading(){
  return <div className="wrap section" role="status" aria-label="Loading page">
    <Skeleton className="loading-title"/>
    <div className="product-grid">{[1,2,3,4].map(item=><Skeleton key={item} className="loading-card"/>)}</div>
  </div>;
}
