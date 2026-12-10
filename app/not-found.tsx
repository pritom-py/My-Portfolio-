import Link from 'next/link'
import {PageHeading} from '@/components/ui'
export default function NotFound() {
  return <div className="shell interior"><PageHeading eyebrow="404" title="Page not found." description="The page may have moved or the address may be incorrect."/><Link className="button primary" href="/">Return home</Link></div>
}