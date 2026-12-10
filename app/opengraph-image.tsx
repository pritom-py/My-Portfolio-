import {ImageResponse} from 'next/og'
export const size={width:1200,height:630}
export const contentType='image/png'
export const alt='Pritom Sarker, Python and Backend Developer'
export default function OpenGraphImage() {
  return new ImageResponse(<div style={{display:'flex',width:'100%',height:'100%',background:'#090e14',color:'#f8fafc',padding:80,flexDirection:'column',justifyContent:'center',border:'16px solid #14342e'}}>
    <div style={{display:'flex',color:'#6ee7b7',fontSize:28,letterSpacing:5}}>PYTHON / BACKEND / AI &amp; ML</div><div style={{display:'flex',fontSize:100,fontWeight:700}}>Pritom Sarker</div><div style={{display:'flex',fontSize:44,color:'#94a3b8'}}>Python &amp; Backend Developer</div>
  </div>,size)
}