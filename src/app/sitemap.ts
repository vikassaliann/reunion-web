import { MetadataRoute } from 'next'
import properties from '@/data/properties.json'
import { BLOG_POSTS } from '@/data/blogs'
import { CATEGORIES } from '@/utils/categories'
import { lastModForBlog, lastModForPath, lastModForProperty } from '@/data/sitemapLastMod'

/**
 * Full indexable sitemap for bot crawling.
 * Categories / properties / blogs are derived from source data so URLs cannot drift.
 * Excludes /explore-udupi and /properties/ocean-cafe (café is /dining only).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.reunionglobal.in'
  const fallback = new Date()

  const propertyUrls = properties
    .filter((property) => property.id !== 'ocean-cafe')
    .map((property) => ({
      url: `${baseUrl}/properties/${property.id}`,
      lastModified: lastModForProperty(property.id, fallback),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))

  const blogUrls = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blogs/${post.slug}`,
    lastModified: lastModForBlog(post.slug, fallback),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }))

  const categoryUrls = CATEGORIES.filter((c) => c.id !== 'all').map((c) => ({
    url: `${baseUrl}/properties/category/${c.id}`,
    lastModified: lastModForPath(`/properties/category/${c.id}`, fallback),
    changeFrequency: 'weekly' as const,
    priority: c.id === 'shivamogga-stays' ? 0.85 : 0.9,
  }))

  const page = (
    path: string,
    entry: Omit<MetadataRoute.Sitemap[number], 'url' | 'lastModified'>,
  ): MetadataRoute.Sitemap[number] => ({
    url: path === '/' ? baseUrl : `${baseUrl}${path}`,
    lastModified: lastModForPath(path, fallback),
    ...entry,
  })

  return [
    page('/', { changeFrequency: 'daily', priority: 1.0 }),
    page('/properties', { changeFrequency: 'daily', priority: 0.95 }),
    ...categoryUrls,
    page('/dining', { changeFrequency: 'weekly', priority: 0.9 }),
    page('/experiences', { changeFrequency: 'weekly', priority: 0.9 }),
    page('/experiences/candlelight-dinner', { changeFrequency: 'weekly', priority: 0.95 }),
    page('/experiences/beach-birthday', { changeFrequency: 'weekly', priority: 0.9 }),
    page('/wellness', { changeFrequency: 'weekly', priority: 0.85 }),
    page('/events', { changeFrequency: 'weekly', priority: 0.85 }),
    page('/civil-construction', { changeFrequency: 'monthly', priority: 0.75 }),
    page('/partner-with-us', { changeFrequency: 'monthly', priority: 0.7 }),
    page('/blogs', { changeFrequency: 'weekly', priority: 0.8 }),
    ...blogUrls,
    page('/about', { changeFrequency: 'monthly', priority: 0.65 }),
    page('/contact', { changeFrequency: 'monthly', priority: 0.7 }),
    page('/privacy-policy', { changeFrequency: 'yearly', priority: 0.3 }),
    page('/terms-and-conditions', { changeFrequency: 'yearly', priority: 0.3 }),
    ...propertyUrls,
  ]
}
