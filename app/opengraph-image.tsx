import {ImageResponse} from 'next/og'
import {profile} from '@/content/portfolio'
export const size={width:1200,height:630}
export const contentType='image/png'
export const alt='Pritom Sarker, Python Backend & Automation Developer'
export default function OpenGraphImage() {
  return new ImageResponse(<div style={{display:'flex',width:'100%',height:'100%',background:'#050913',color:'#f5f7ff',padding:80,flexDirection:'column',justifyContent:'center',border:'16px solid #5242a0'}}>
    <div style={{display:'flex',color:'#bda9ff',fontSize:28,letterSpacing:5}}>PYTHON / BACKEND / AUTOMATION</div>
    <div style={{display:'flex',fontSize:100,fontWeight:700}}>{profile.name}</div>
    <div style={{display:'flex',fontSize:42,color:'#c0c5d2'}}>{profile.role}</div>
  </div>,size)
}
