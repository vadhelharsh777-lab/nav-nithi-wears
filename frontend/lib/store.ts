'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Line = { id:string; size:string; quantity:number };
type Profile = {name:string; email:string};
type Store = {
  ready:boolean; bag:Line[]; profile:Profile|null; saved:Record<string,string[]>;
  add:(line:Line)=>void; quantity:(id:string,size:string,quantity:number)=>void;
  signIn:(profile:Profile)=>void; signOut:()=>void; save:(ids:string[])=>void;
};
export const useStore = create<Store>()(persist((set) => ({
  ready:false, bag:[], profile:null, saved:{},
  add:(line)=>set(({bag})=>{
    const match = bag.find(item=>item.id===line.id && item.size===line.size);
    return {bag:match ? bag.map(item=>item===match ? {...item,quantity:Math.min(20,item.quantity+line.quantity)} : item) : [...bag,line]};
  }),
  quantity:(id,size,quantity)=>set(({bag})=>({bag:bag.flatMap(item=>item.id===id && item.size===size ? quantity>0 ? [{...item,quantity:Math.min(20,quantity)}] : [] : [item])})),
  signIn:(profile)=>set({profile}),
  signOut:()=>set({profile:null}),
  save:(ids)=>set(state=>state.profile ? {saved:{...state.saved,[state.profile.email]:ids}} : {}),
}),{name:'navnidhi-store-v1',partialize:({bag,profile,saved})=>({bag,profile,saved})}));
export function hydrateStore(){
  useStore.setState({ready:true});
}
