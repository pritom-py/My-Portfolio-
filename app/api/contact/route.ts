import {inquiry} from '@/lib/contact'
import {siteUrl} from '@/lib/site'
const limit=32768
async function readBody(request:Request):Promise<string> {
  const reader=request.body?.getReader()
  if(!reader) throw new Error('Missing body')
  const decoder=new TextDecoder()
  let bytes=0
  let body=''
  try {
    for(;;) {
      const {done,value}=await reader.read()
      if(done) return body+decoder.decode()
      bytes+=value.byteLength
      if(bytes>limit) {
        await reader.cancel()
        throw new Error('Oversized body')
      }
      body+=decoder.decode(value,{stream:true})
    }
  } finally {reader.releaseLock()}
}
export async function POST(request:Request) {
  const backend=process.env.CONTACT_API_URL
  const secret=process.env.CONTACT_PROXY_SECRET
  if(!backend || !secret) return Response.json({error:'unavailable'},{status:503})
  const origin=request.headers.get('origin')
  const allowed=siteUrl?.origin ?? new URL(request.url).origin
  if(origin!==allowed || request.headers.get('sec-fetch-site')==='cross-site') return Response.json({error:'forbidden'},{status:403})
  if(!request.headers.get('content-type')?.startsWith('application/json')) return Response.json({error:'unsupported_media'},{status:415})
  let body:unknown
  try {body=JSON.parse(await readBody(request))} catch {return Response.json({error:'invalid'},{status:400})}
  const parsed=inquiry.safeParse(body)
  if(!parsed.success || parsed.data.website) return Response.json({error:'invalid'},{status:400})
  try {
    const response=await fetch(new URL('/api/v1/contact',backend),{method:'POST',headers:{'Content-Type':'application/json','X-Portfolio-Secret':secret},body:JSON.stringify(parsed.data),signal:AbortSignal.timeout(9500),redirect:'error'})
    if(response.status===202) return Response.json({accepted:true},{status:202})
    return Response.json({error:'delivery_unavailable'},{status:response.status===429?429:502})
  } catch {return Response.json({error:'delivery_unavailable'},{status:502})}
}