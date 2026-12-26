import { MetadataRoute } from 'next'
import { productsDetails } from '@/data/products'
import { articles } from '@/data/articles'
import { catalogCover, catalogs } from '@/data/catalogs'

/**
 * Dynamic Sitemap Generator for Al-Amoudi Furniture
 *
 * This generates a sitemap automatically based on the NEXT_PUBLIC_SITE_URL
 * environment variable, making it production-ready for any domain.
 *
 * The sitemap includes:
 * - Homepage
 * - Static pages (about, contact)
 * - All product pages from the products data
 *
 * Product entries list their photos and videos, so Google Images and video search find the owner's
 * own pictures (the «صور موكيت» searches) without a page of their own.
 *
 * lastModified is the date a page's content really changed, never the build date.
 * Bump a page's date here (or `updated` in the products data) when its text changes.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  // Use environment variable for the base URL
  // Falls back to production domain if not set
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.elamoudifurniture.com'

  // Static pages with their priorities and change frequencies
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: '2026-12-26',
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: '2026-11-09',
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/carpets`,
      lastModified: '2026-12-19',
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/catalogs`,
      lastModified: '2026-12-26',
      changeFrequency: 'monthly',
      priority: 0.8,
      images: catalogs.map((c) => `${baseUrl}${catalogCover(c)}`),
    },
    {
      url: `${baseUrl}/furniture`,
      lastModified: '2026-11-09',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/decor`,
      lastModified: '2026-11-09',
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: '2026-11-09',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: '2026-11-09',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/reviews`,
      lastModified: '2026-12-01',
      changeFrequency: 'weekly',
      priority: 0.6,
    },
  ]

  // Generate product pages dynamically from the products data
  const productPages: MetadataRoute.Sitemap = productsDetails.map((product) => ({
    url: `${baseUrl}/products/${product.id}`,
    lastModified: product.updated,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
    images: product.images.map((src) => (src.startsWith('http') ? src : `${baseUrl}${encodeURI(src)}`)),
    videos: product.videos?.map((v) => ({
      title: v.title,
      description: `${v.title} من العمودي للمفروشات بالرياض.`,
      thumbnail_loc: `${baseUrl}/furniture/${v.file}.jpg`,
      content_loc: `${baseUrl}/furniture/${v.file}.mp4`,
      duration: v.seconds,
      publication_date: `${v.uploaded ?? '2026-11-09'}T12:00:00+03:00`,
    })),
  }))

  // Combine all pages
  return [...staticPages, ...productPages, ...articlePages()]
}

/** Articles, and their index only once one is live. */
function articlePages(): MetadataRoute.Sitemap {
  if (articles.length === 0) return []
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.elamoudifurniture.com'
  const newest = articles.map((article) => article.updated).sort().at(-1)
  return [
    { url: `${baseUrl}/articles`, lastModified: newest, changeFrequency: 'weekly', priority: 0.7 },
    ...articles.map((article) => ({
      // Percent-encoded, as the page canonical is (Arabic slug).
      url: `${baseUrl}/articles/${encodeURIComponent(article.slug)}`,
      lastModified: article.updated,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
