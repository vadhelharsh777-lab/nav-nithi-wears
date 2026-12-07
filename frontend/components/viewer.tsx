'use client';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Component, useEffect, useState } from 'react';
import { CatmullRomCurve3, Vector3 } from 'three';
import type { Product } from '@/lib/catalog';

class ViewerBoundary extends Component<{children:React.ReactNode},{failed:boolean}> {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  render(){return this.state.failed?<p className="viewer-note">3D preview is unavailable. The gallery is available above.</p>:this.props.children;}
}
function Garment({product,angle}:{product:Product;angle:number}){
  const material=<meshStandardMaterial color={product.shade} roughness={.9}/>;
  const isSaree=product.category==='Sarees';
  const isBottom=product.category==='Bottom Wear';
  const hasTrousers=isBottom||product.category==='Kurta Sets';
  const drape=new CatmullRomCurve3([new Vector3(-.49,.88,.2),new Vector3(-.15,.44,.36),new Vector3(.44,.1,.25),new Vector3(.58,-.91,.04)]);
  return <group rotation-y={angle}>
    {!isBottom&&<mesh position={[0,.05,0]} scale={[1,1,.54]}><cylinderGeometry args={[.41,isSaree?.65:.58,1.81,48]}/>{material}</mesh>}
    {!isBottom&&!isSaree&&[-1,1].map(side=><mesh key={side} position={[side*.51,.56,0]} rotation-z={side*.5} scale={[1,1,.8]}><cylinderGeometry args={[.16,.115,.76,32]}/>{material}</mesh>)}
    {isSaree&&<mesh><tubeGeometry args={[drape,48,.075,12,false]}/><meshStandardMaterial color="#b49772" roughness={.7}/></mesh>}
    {hasTrousers&&[-1,1].map(side=><mesh key={side} position={[side*.22,isBottom?0:-.63,0]} scale={[1,1,.76]}><cylinderGeometry args={[.22,.17,isBottom?1.95:1.24,32]}/>{material}</mesh>)}
  </group>;
}
export default function Viewer({product}:{product:Product}){
  const [supported,setSupported]=useState<boolean|null>(null);
  const [angle,setAngle]=useState(0);
  useEffect(()=>{const test=document.createElement('canvas');try{const context=test.getContext('webgl2');setSupported(Boolean(context));context?.getExtension('WEBGL_lose_context')?.loseContext();}catch{setSupported(false);}},[]);
  if(supported===false)return <p className="viewer-note">Your browser could not start the 3D preview. Choose Full look or Detail crop to see the garment.</p>;
  if(supported===null)return <div role="status" aria-label="Loading 3D preview" className="skeleton preview"/>;
  return <ViewerBoundary><div className="viewer">
    <Canvas camera={{position:[0,.25,4],fov:42}} dpr={[1,1.6]}><ambientLight intensity={1.8}/><directionalLight position={[3,4,3]} intensity={2.2}/><Garment product={product} angle={angle}/><OrbitControls enablePan={false} minDistance={2.6} maxDistance={6}/></Canvas>
    <label>Rotate silhouette <input type="range" min="0" max="360" value={Math.round(angle*180/Math.PI)} onChange={event=>setAngle(event.target.valueAsNumber*Math.PI/180)}/></label>
    <p>Illustrative 3D silhouette</p>
  </div></ViewerBoundary>;
}
