import type {MetadataRoute} from 'next'
import {siteUrl} from '@/lib/site'
import {navigation,projects,publishedArticles} from '@/content/portfolio'
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return []
  const paths=[...navigation.map(item => item.href),'/contact',...projects.map(project=>'/projects/'+project.slug),...publishedArticles.map(article=>'/blog/'+article.slug)]
  return paths.map(path=>({url:new URL(path,siteUrl).href}))
}