import ReactMarkdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import {Children,isValidElement,type ReactNode} from 'react'
import type {Element,Root,RootContent} from 'hast'
import {CopyCode} from './copy-code'

function textOf(value:ReactNode):string {
  return Children.toArray(value).map(child=>typeof child==='string' || typeof child==='number' ? String(child) : isValidElement<{children?:ReactNode}>(child) ? textOf(child.props.children) : '').join('')
}

function headingText(node:RootContent):string {
  if(node.type==='text') return node.value
  if(node.type==='element') {
    if(node.tagName==='img') return String(node.properties.alt ?? '')
    return node.children.map(headingText).join('')
  }
  return ''
}

function rehypeOutline({enabled}:{enabled:boolean}) {
  return (tree:Root) => {
    if(!enabled) return
    const items:Element[]=[]
    for(const node of tree.children) {
      if(node.type!=='element' || node.tagName!=='h2') continue
      const id='section-'+(items.length+1)
      node.properties.id=id
      items.push({
        type:'element',tagName:'li',properties:{},children:[{
          type:'element',tagName:'a',properties:{href:'#'+id},children:[{type:'text',value:headingText(node)}],
        }],
      })
    }
    if(!items.length) return
    tree.children.unshift({
      type:'element',tagName:'nav',properties:{className:['panel'],ariaLabel:'Article contents'},children:[
        {type:'element',tagName:'p',properties:{},children:[{type:'text',value:'On this page'}]},
        {type:'element',tagName:'ol',properties:{},children:items},
      ],
    })
  }
}

export function Markdown({source,contents=false}:{source:string;contents?:boolean}) {
  return <div className="prose"><ReactMarkdown rehypePlugins={[rehypeHighlight,[rehypeOutline,{enabled:contents}]]} components={{
    pre:({children})=><div className="code-block"><CopyCode value={textOf(children)}/><pre>{children}</pre></div>,
  }}>{source}</ReactMarkdown></div>
}