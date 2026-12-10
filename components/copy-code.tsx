'use client'
import {useState} from 'react'
export function CopyCode({value}:{value:string}) {
  const [status,setStatus]=useState('')
  return <><button type="button" className="icon-button copy" onClick={async ()=>{
    try {await navigator.clipboard.writeText(value);setStatus('Copied')} catch {setStatus('Copy unavailable')}
  }}>Copy code</button><span className="results" role="status">{status}</span></>
}