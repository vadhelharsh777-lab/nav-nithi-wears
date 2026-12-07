'use client';
import { ArrowLeft, ArrowRight, Bookmark, Check } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { heights, occasions, products, silhouettes, skinTones, tones } from '@/lib/catalog';
import { useStore } from '@/lib/store';
import { ProductCard } from './catalog-ui';
import { create } from 'zustand';

const steps=['Silhouette','Proportions & tone','Colour & occasion'];
const outlines=[
  'M15 6 Q20 2 25 6 L24 14 Q27 19 30 29 Q20 33 10 29 Q13 19 16 14Z',
  'M14 6 Q20 2 26 6 L26 13 Q32 20 27 28 Q20 31 13 28 Q8 20 14 13Z',
  'M13 6 Q20 2 27 6 L26 16 L27 29 Q20 31 13 29 L14 16Z',
  'M11 6 Q20 2 29 6 Q29 11 24 16 Q24 21 29 28 Q20 32 11 28 Q16 21 16 16 Q11 11 11 6Z',
];
type Answers={silhouette:string;height:string;skin:string;tone:string;occasion:string};
const blank={silhouette:'',height:'',skin:'',tone:'',occasion:''};
const useQuiz = create<{step:number;answers:Answers;setStep:(step:number)=>void;setAnswers:(answers:Answers)=>void}>(set=>({
  step:0, answers:blank, setStep:step=>set({step}), setAnswers:answers=>set({answers}),
}));
export function Quiz(){
  const {step,setStep,answers,setAnswers}=useQuiz();
  const [saved,setSaved]=useState(false);
  const heading=useRef<HTMLHeadingElement>(null);
  const profile=useStore(state=>state.ready?state.profile:null);
  const save=useStore(state=>state.save);
  const progress=(next:number)=>{setStep(next);requestAnimationFrame(()=>heading.current?.focus());};
  const options=(key:keyof Answers,title:string,choices:string[])=><fieldset className="quiz-group"><legend>{title}</legend><div className={'quiz-options '+(key==='silhouette'?'shapes':'')}>{choices.map((choice,i)=><label className="choice" key={choice}><input type="radio" name={key} value={choice} checked={answers[key]===choice} onChange={()=>{setAnswers({...answers,[key]:choice});setSaved(false);}} required/><span>{key==='silhouette'&&<svg aria-hidden="true" viewBox="0 0 40 36" width="40" height="36"><path d={outlines[i]} fill="none" stroke="currentColor" strokeWidth="1.4"/></svg>}{choice}</span></label>)}</div></fieldset>;
  const score=(product:typeof products[number])=>Number(product.occasions.includes(answers.occasion))*5+Number(product.tone===answers.tone)*3+Number(product.silhouettes.includes(answers.silhouette))*2+Number(product.heights.includes(answers.height))+Number(product.undertones.includes(answers.skin));
  const ranked=[...products].sort((a,b)=>score(b)-score(a)).slice(0,3);
  return <section className="wrap section quiz-section">
    {step<3?<div className="quiz-panel">
      <ol className="quiz-steps">{steps.map((name,i)=><li key={name} aria-current={i===step?'step':undefined}><span>{i+1}</span>{name}</li>)}</ol>
      <h2 tabIndex={-1} ref={heading}>{['What is your silhouette?','Tell us a little about yourself','What are you dressing for?'][step]}</h2>
      <form onSubmit={event=>{event.preventDefault();progress(step+1);}}>
        <motion.div key={step} initial={{opacity:.4,y:5}} animate={{opacity:1,y:0}}>
          {step===0&&options('silhouette','Choose the shape that feels closest',silhouettes)}
          {step===1&&<>{options('height','Height category',heights)}{options('skin','Skin undertone',skinTones)}</>}
          {step===2&&<>{options('tone','Preferred colour tone',tones)}{options('occasion','Target occasion',occasions)}</>}
        </motion.div>
        <div className="quiz-actions">{step>0&&<button type="button" className="button outline" onClick={()=>progress(step-1)}><ArrowLeft size={17}/> Back</button>}<button className="button" type="submit">{step===2?'Find matching outfits':'Continue'} <ArrowRight size={17}/></button></div>
      </form>
    </div>:<>
      <div className="section-heading"><div><p className="eyebrow">Your personal edit</p><h2 tabIndex={-1} ref={heading}>Your matching outfits</h2><p className="muted">Selected for your {answers.occasion.toLowerCase()} plans and {answers.tone.toLowerCase()} palette.</p></div><button className="button outline" onClick={()=>progress(2)}>Edit answers</button></div>
      <div className="product-grid shop-grid">{ranked.map(product=><ProductCard key={product.id} product={product}/>)}</div>
      <div className="quiz-actions">{profile?<button className="button" onClick={()=>{save(ranked.map(product=>product.id));setSaved(true);}}>{saved?<Check size={18}/>:<Bookmark size={18}/>} {saved?'Saved to your account':'Save recommendations'}</button>:<Link className="button" href="/login?from=style"><Bookmark size={17}/> Log in to save</Link>}</div>
    </>}
  </section>;
}
