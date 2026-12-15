import {RevealSections} from '@/components/reveal'

export default function Template({children}: {children:React.ReactNode}) {
  return <div className="page-transition"><RevealSections/>{children}</div>
}
