import type {MetadataRoute} from 'next'
import {publicSiteUrl} from '@/lib/site'
import {navigation,projects,publishedArticles} from '@/content/portfolio'
export default function sitemap(): MetadataRoute.Sitemap {

  const paths=[...navigation.map(item => item.href),...projects.map(project=>'/projects/'+project.slug),...publishedArticles.map(article=>'/blog/'+article.slug)]
  return paths.map(path=>({url:new URL(path,publicSiteUrl).href}))
}