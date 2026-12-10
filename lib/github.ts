import {profile,selectedRepositories} from '@/content/portfolio'
import {z} from 'zod'
const repo=z.object({name:z.string(),description:z.string().nullable(),language:z.string().nullable(),updated_at:z.string().datetime(),stargazers_count:z.number().int().nonnegative()})
export async function githubRepositories() {
  if (!profile.github || !selectedRepositories.length) return []
  const url=new URL(profile.github)
  const owner=url.pathname.split('/').filter(Boolean)[0]
  if (url.hostname!=='github.com' || !owner || !/^[\w-]+$/.test(owner)) return []
  return Promise.all(selectedRepositories.map(async name=>{
    const href='https://github.com/'+owner+'/'+encodeURIComponent(name)
    const fallback={name,href,details:undefined}
    try {
      const response=await fetch('https://api.github.com/repos/'+owner+'/'+encodeURIComponent(name),{next:{revalidate:3600},signal:AbortSignal.timeout(4000),headers:{Accept:'application/vnd.github+json'}})
      const details=response.ok ? repo.safeParse(await response.json()) : undefined
      return details?.success ? {name,href,details:details.data} : fallback
    } catch {return fallback}
  }))
}