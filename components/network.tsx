'use client'
import {useEffect,useRef,useState} from 'react'
import {Box,BrainCircuit,Database,Globe,Terminal,Zap} from 'lucide-react'
const nodes = [
  {id:'client',name:'Client',icon:Globe,x:84,y:168,description:'Sends a request and consumes a structured response.'},
  {id:'api',name:'REST API',icon:Terminal,x:224,y:168,description:'Validates requests and defines the service contract.'},
  {id:'python',name:'Python Backend',icon:Box,x:375,y:168,description:'Coordinates business logic, storage, inference, and jobs.'},
  {id:'db',name:'PostgreSQL',icon:Database,x:375,y:62,description:'Persists structured application records.'},
  {id:'ml',name:'ML Inference',icon:BrainCircuit,x:375,y:274,description:'Returns a model output when the workflow calls for one.'},
  {id:'jobs',name:'Automation',icon:Zap,x:224,y:274,description:'Runs background work outside the request path.'},
] as const
const paths=['M147 168H161','M287 168H310','M375 146V84','M375 190V252','M310 168H302Q297 168 297 182V258Q297 274 287 274']
export function Network() {
  const container=useRef<HTMLElement>(null)
  const diagram=useRef<SVGSVGElement>(null)
  const [selected,setSelected]=useState<(typeof nodes)[number]>(nodes[2])
  useEffect(() => {
    const root=container.current
    const svg=diagram.current
    if (!root || !svg) return
    const preference=window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 600px)')
    let visible=false
    const update=() => visible && !preference.matches && !document.hidden ? svg.unpauseAnimations() : svg.pauseAnimations()
    const observer=new IntersectionObserver(([entry]) => {visible=entry.isIntersecting;update()})
    observer.observe(root)
    preference.addEventListener('change',update)
    document.addEventListener('visibilitychange',update)
    update()
    return () => {observer.disconnect();preference.removeEventListener('change',update);document.removeEventListener('visibilitychange',update)}
  },[])
  return <figure ref={container} className="network" onPointerMove={event => {
    if(event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect=event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--shift',((event.clientX-rect.left)/rect.width-.5)*8+'px')
  }} onPointerLeave={event => event.currentTarget.style.removeProperty('--shift')}>
    <div className="network-bar"><span><span className="window-dot"/> Architecture explorer</span><span>Illustrative</span></div>
    <div className="network-grid">
      <svg ref={diagram} viewBox="0 0 466 334" aria-label="Interactive example of a backend request flow">
        {paths.map((d,index) => <g key={d}><path d={d} className="flow-line"/><circle r="2.6" className="packet"><animateMotion dur={index<2 ? '2.5s' : '4s'} begin={index*.45+'s'} repeatCount="indefinite" path={d}/></circle></g>)}
        {nodes.map(node => <g key={node.id} role="button" aria-label={node.name} aria-pressed={selected.id===node.id} tabIndex={0} className={selected.id===node.id?'network-node selected':'network-node'} transform={'translate('+node.x+' '+node.y+')'} onClick={() => setSelected(node)} onKeyDown={event => {
          if(event.key==='Enter' || event.key===' ') {event.preventDefault();setSelected(node)}
        }}>
          <rect x="-63" y="-22" width="126" height="44" rx="9"/>
          <node.icon x={-53} y={-8} width={16} height={16} strokeWidth={1.6}/>
          <text x="-31" y="4">{node.name}</text>
        </g>)}
      </svg>
    </div>
    <figcaption aria-live="polite"><strong>{selected.name}</strong><span>{selected.description}</span></figcaption>
  </figure>
}