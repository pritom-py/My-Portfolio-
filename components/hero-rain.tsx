import type {CSSProperties} from 'react'

const dropCount=27
const drops=Array.from({length:dropCount},(_,index)=>{
  const duration=4.6+(index*7%11)*.36
  return {
    '--rain-position': (index+.3+(index*5%9)*.055)*100/dropCount+'%',
    '--rain-duration': duration+'s',
    '--rain-delay': -(index*.83%duration)+'s',
    '--rain-length': 10+(index*13%19)+'px',
    '--rain-opacity': .24+(index*3%8)*.027,
  } as CSSProperties
})

export function HeroRain() {
  return <div className="hero-rain" aria-hidden="true">
    {drops.map((style,index)=><span key={index} style={style}/>)}
  </div>
}
