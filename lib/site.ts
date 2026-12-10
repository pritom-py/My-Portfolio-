import type {Metadata} from 'next'
export const siteUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined
export function metadata(title: string, description: string, path: string): Metadata {
  const canonical = siteUrl ? new URL(path, siteUrl) : undefined
  return {title,description,alternates:canonical ? {canonical} : undefined,openGraph:{title,description,url:canonical,images:['/opengraph-image']}}
}
export function safeJson(data: object) {
  return JSON.stringify(data).replaceAll('<','\\u003c')
}