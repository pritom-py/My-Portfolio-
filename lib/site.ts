import type {Metadata} from 'next'
export const siteUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined
export const publicSiteUrl = siteUrl ?? new URL('https://my-protfolio-pritom.vercel.app/')

export function metadata(title: string, description: string, path: string): Metadata {
  const canonical = new URL(path, publicSiteUrl)
  return {title,description,alternates:{canonical},openGraph:{title,description,url:canonical,images:['/opengraph-image']}}
}
export function safeJson(data: object) {
  return JSON.stringify(data).replaceAll('<','\\u003c')
}