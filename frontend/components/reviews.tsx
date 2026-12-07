'use client';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';

const reviews=[
  ['The linen feels so light, and the pockets make it a piece I reach for every week.','Ananya, Ahmedabad'],
  ['The sage set is easy to wear all day and still feels put together in the evening.','Meera, Mumbai'],
  ['The handloom saree has a beautiful texture and drapes with very little adjusting.','Ishita, Bengaluru'],
];
export function Reviews(){
  const [index,setIndex]=useState(0);
  return <section className="reviews section"><div className="wrap"><p className="eyebrow">The NAVNIDHI community</p><h2>Notes from our customers</h2>
    <div className="review-row">
      <button className="icon circle" aria-label="Previous review" onClick={()=>setIndex((index+reviews.length-1)%reviews.length)}><ArrowLeft size={18}/></button>
      <figure aria-live="polite"><div className="stars" aria-label="5 stars">{Array.from({length:5},(_,i)=><Star key={i} size={13} aria-hidden="true"/>)}</div><blockquote>“{reviews[index][0]}”</blockquote><figcaption>{reviews[index][1]} · Sample review</figcaption></figure>
      <button className="icon circle" aria-label="Next review" onClick={()=>setIndex((index+1)%reviews.length)}><ArrowRight size={18}/></button>
    </div>
  </div></section>;
}
