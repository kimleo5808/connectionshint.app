import { siteConfig } from '@/config/site'
import { CATEGORY_THEMES } from '@/data/categories'
import { GUIDES } from '@/data/guides'
import { PATTERN_PAGE_CONFIGS } from '@/data/pattern-pages'
import { getAllPuzzles, getAvailableMonths } from '@/lib/connections-data'
import { getPosts } from '@/lib/getBlogs'
import { MetadataRoute } from 'next'

const siteUrl = siteConfig.url

// Render at request time so the sitemap always lists every puzzle currently in
// KV. With a static build (or even ISR), the sitemap is frozen at the stale
// build-time JSON fallback and omits ~80 days of newer puzzle URLs, so search
// engines never discover them.
export const dynamic = 'force-dynamic'

type ChangeFrequency = 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never' | undefined

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = [
    '',
    '/connections-hint-today',
    '/connections-hint-yesterday',
    '/connections-difficulty',
    '/connections-patterns',
    '/how-to-play-connections',
    '/connections-hint-faq',
    '/connections-hint',
    '/connections-unlimited',
    '/wordle-unlimited',
    '/strands-unlimited',
    '/connections-practice',
    '/timed-connections',
    '/mini-connections',
    '/connections-for-kids',
    '/emoji-connections',
    '/connections-practice/purple-groups',
    '/connections-reverse-rainbow',
    '/guides/connections-one-away',
    '/connections-word-finder',
    '/most-common-connections-words',
    '/connections-maker',
    '/connections-results',
    '/connections-categories',
    '/connections-stats',
    '/connections-streak',
    '/connections-vs-wordle',
    '/connections-printable',
    '/connections-solver',
    '/connections-scratchpad',
    '/connections-sports-edition',
    '/connections-sports-edition/archive',
    '/about',
    '/contact',
    '/share',
    '/privacy-policy',
    '/terms-of-service',
  ]

  const allPuzzles = await getAllPuzzles()
  const latestPuzzleDate = allPuzzles[0]?.date ? new Date(allPuzzles[0].date) : new Date('2026-11-21')
  const staticSiteLastMod = new Date('2026-12-06')

  const dailyPages = new Set([
    '',
    '/connections-hint-today',
    '/connections-hint-yesterday',
    '/connections-hint',
    '/connections-sports-edition',
    '/connections-sports-edition/archive',
  ])

  const pages = staticPages.map(page => ({
    url: `${siteUrl}${page}`,
    lastModified: dailyPages.has(page) ? latestPuzzleDate : staticSiteLastMod,
    changeFrequency: (dailyPages.has(page) ? 'daily' : 'weekly') as ChangeFrequency,
    priority:
      page === '' ? 1.0
      : page === '/connections-hint-today' || page === '/connections-unlimited' || page === '/wordle-unlimited' || page === '/strands-unlimited' ? 0.95
      : ['/connections-practice', '/connections-maker', '/connections-for-kids', '/connections-printable', '/connections-sports-edition', '/connections-word-finder', '/most-common-connections-words'].includes(page) ? 0.9
      : 0.8,
  }))

  // Letter pages (4-11 letters)
  const letterPages = [4, 5, 6, 7, 8, 9, 10, 11].map(n => ({
    url: `${siteUrl}/${n}-letters`,
    lastModified: staticSiteLastMod,
    changeFrequency: 'monthly' as ChangeFrequency,
    priority: 0.5,
  }))

  // Guide pages
  const guidesIndex = {
    url: `${siteUrl}/guides`,
    lastModified: staticSiteLastMod,
    changeFrequency: 'weekly' as ChangeFrequency,
    priority: 0.8,
  }

  const guidePages = GUIDES.map(guide => ({
    url: `${siteUrl}/guides/${guide.slug}`,
    lastModified: staticSiteLastMod,
    changeFrequency: 'monthly' as ChangeFrequency,
    priority: 0.8,
  }))

  // Dated puzzle pages (numbered URLs 301-redirect here to avoid duplicate index bloat)
  const puzzlePages = allPuzzles.map(puzzle => ({
    url: `${siteUrl}/connections-hint/${puzzle.date}`,
    lastModified: new Date(puzzle.date),
    changeFrequency: 'monthly' as ChangeFrequency,
    priority: 0.6,
  }))

  const months = await getAvailableMonths()
  const monthPages = months.map(yearMonth => ({
    url: `${siteUrl}/connections-hint/${yearMonth.slice(0, 4)}/${yearMonth.slice(5, 7)}`,
    lastModified: new Date(`${yearMonth}-01`),
    changeFrequency: 'monthly' as ChangeFrequency,
    priority: 0.65,
  }))

  // Category theme pages
  const categoryPages = CATEGORY_THEMES.map(theme => ({
    url: `${siteUrl}/connections-categories/${theme.slug}`,
    lastModified: latestPuzzleDate,
    changeFrequency: 'weekly' as ChangeFrequency,
    priority: 0.75,
  }))

  const patternPages = PATTERN_PAGE_CONFIGS.map(page => ({
    url: `${siteUrl}/connections-patterns/${page.slug}`,
    lastModified: staticSiteLastMod,
    changeFrequency: 'monthly' as ChangeFrequency,
    priority: 0.75,
  }))

  // Blog pages
  const { posts } = await getPosts('en')

  const blogIndex = {
    url: `${siteUrl}/blog`,
    lastModified: staticSiteLastMod,
    changeFrequency: 'weekly' as ChangeFrequency,
    priority: 0.7,
  }

  const postPages = posts
    .filter(post => Boolean(post.slug))
    .map(post => {
      const normalizedSlug = post.slug.startsWith('/') ? post.slug : `/${post.slug}`
      const postPath = normalizedSlug.startsWith('/blog/')
        ? normalizedSlug
        : `/blog${normalizedSlug}`

      return {
        url: `${siteUrl}${postPath}`,
        lastModified: post.date ? new Date(post.date) : staticSiteLastMod,
        changeFrequency: 'monthly' as ChangeFrequency,
        priority: 0.65,
      }
    })

  return [
    ...pages,
    ...letterPages,
    guidesIndex,
    ...guidePages,
    ...puzzlePages,
    ...monthPages,
    ...patternPages,
    ...categoryPages,
    blogIndex,
    ...postPages,
  ]
}
