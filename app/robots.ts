import { siteConfig } from '@/config/site'
import type { MetadataRoute } from 'next'

const siteUrl = siteConfig.url

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/api/',
        '/error',
        '/cdn-cgi/',
        '/*?date=',
        '/*?month=',
        '/*?word=',
        '/*?board=',
        '/*?number=',
      ],
    },
    sitemap: `${siteUrl}/sitemap.xml`
  }
}
