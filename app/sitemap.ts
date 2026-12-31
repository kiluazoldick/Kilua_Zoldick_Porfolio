import type { MetadataRoute } from 'next'
import { BLOG_POSTS } from './data'
import { WEBSITE_URL } from '@/lib/constants'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  const pages: MetadataRoute.Sitemap = [
    { url: WEBSITE_URL, lastModified, priority: 1 },
    { url: `${WEBSITE_URL}/travaux`, lastModified, priority: 0.8 },
    { url: `${WEBSITE_URL}/a-propos`, lastModified, priority: 0.7 },
    { url: `${WEBSITE_URL}/journal`, lastModified, priority: 0.7 },
  ]

  const articles: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${WEBSITE_URL}${post.link}`,
    lastModified,
    priority: 0.6,
  }))

  return [...pages, ...articles]
}
