import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Code2, Pause, Play } from 'lucide-react';
import './toolkit.css';
const technologies = [
 ['HTML5','html5'],['CSS3','css3'],['JavaScript','javascript'],['React.js','react'],['Tailwind CSS','tailwindcss'],
 ['Python','python'],['Java','java'],['Node.js','nodejs'],['MySQL','mysql'],['MongoDB','mongodb'],['Firebase','firebase'],
 ['Git','git'],['GitHub','github'],['VS Code','vscode'],['Postman','postman'],['Figma','figma'],['n8n','n8n'],['Linux','linux'],['Docker','docker'],['AWS','amazonwebservices'],
];
export default function Toolkit() {
 const section = useRef<HTMLElement>(null);
 const scene = useRef<HTMLDivElement>(null);
 const [selected,setSelected] = useState<number | null>(null);
 const [paused,setPaused] = useState(false);
 const [visible,setVisible] = useState(false);
 const [reduced,setReduced] = useState(false);
 useEffect(()=>{
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const update=()=>setReduced(media.matches); update(); media.addEventListener('change',update);
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:0});
  if(section.current)observer.observe(section.current);
  return()=>{observer.disconnect();media.removeEventListener('change',update)};
 },[]);
 return <section id="skills" ref={section} className={`toolkit page-section wrap ${visible?'is-visible':''}`} aria-label="Technology showcase" data-paused={paused||reduced||!visible}>
  <button className="toolkit-motion" type="button" aria-label={paused?'Play technology animation':'Pause technology animation'} aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?<Play size={16}/>:<Pause size={16}/>}</button>
  <div className="tech-space" ref={scene} onPointerMove={event=>{
   if(reduced||paused||event.pointerType!=='mouse')return;
   const r=event.currentTarget.getBoundingClientRect();
   event.currentTarget.style.setProperty('--px',`${(event.clientX-r.left-r.width/2)*.018}px`);
   event.currentTarget.style.setProperty('--py',`${(event.clientY-r.top-r.height/2)*.018}px`);
  }} onPointerLeave={()=>{scene.current?.style.setProperty('--px','0px');scene.current?.style.setProperty('--py','0px')}}>
   <div className="tech-depth">
    <div className="tech-aura" aria-hidden="true"/>
    {[0,1].map(ring=><div key={ring} className={`tech-ring ring-${ring}`}>
     <div className="tech-path" aria-hidden="true"/>
     <div className="tech-rotation">
      {technologies.map(([name,icon],index)=>{
       const start = ring ? 7 : 0, end = ring ? technologies.length : 7; if(index<start||index>=end)return null;
       const position=index-start, total=end-start;
       return <div key={icon} className="tech-node" style={{'--angle':`${position*360/total + (ring ? 13 : -9)}deg`,'--delay':`${-index*.61}s`} as CSSProperties}>
        <div className="tech-position"><div className="tech-upright"><div className="tech-counter"><div className="tech-float">
         <button className={`tech-icon ${selected===index?'is-selected':''}`} type="button" aria-label={name} aria-pressed={selected===index} onClick={()=>setSelected(selected===index?null:index)}>
          <img src={`/icons/toolkit/${icon}.svg`} width="40" height="40" alt="" draggable={false}/>

         </button>
        </div></div></div></div>
       </div>;
      })}
     </div>
    </div>)}
    <button className="tech-core" type="button" aria-label="Reset technology selection" onClick={()=>setSelected(null)}><span key={selected ?? -1} className="tech-mark">{selected === null ? <Code2 size={36} strokeWidth={1.4}/> : <img src={`/icons/toolkit/${technologies[selected][1]}.svg`} alt="" />}</span></button>
    <div className="tech-label" aria-live="polite">{selected !== null && <span key={selected}>{technologies[selected][0]}</span>}</div>
   </div>
  </div>
  <div className="tech-copy">
   <span className="mono">Tools & technologies</span>
   <h2>Ideas take shape<br/><em>through the right tools.</em></h2>
   <p>A collection of technologies I use to design, build and explore digital experiences. Select an icon to bring it to the center.</p>
  </div>
 </section>;
}

