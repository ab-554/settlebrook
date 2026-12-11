// ─────────────────────────────────────────────────────────────────────────────
// app/sitemap.ts
// Updates:
//   • /car-accident-settlement-calculator/ priority 0.9
//   • /workers-comp-settlement-calculator/ priority 0.9
//   • All pain & suffering, car accident, and workers' comp state pages mapped dynamically
//   • 2026-09-23: lastModified now uses each page's real last content-change
//     date (git history) instead of build-time new Date() — update the
//     relevant constant below when you next materially change a page.
//     Noindexed workers-comp state pages are excluded (see
//     NOINDEXED_WORKERS_COMP_SLUGS in lib/data/workersCompStates.ts).
//   • 2026-09-24 (Sprint A4): the page list itself now comes from
//     lib/data/sitePaths.ts's getIndexablePaths() — the same function
//     components/ads/AdsenseScript.tsx uses to decide where the AdSense
//     script loads. This file only attaches lastModified/changeFrequency/
//     priority metadata per path; it no longer independently decides which
//     pages exist. A path missing its metadata below fails the build (see
//     resolvePathMeta's throw and assertPathsMatchIndexablePaths) rather
//     than silently falling back to a default, since a silent fallback
//     here is exactly the kind of drift that let /editorial-policy/ and
//     the benefits-table page ship without the AdSense script last sprint.
// ─────────────────────────────────────────────────────────────────────────────

import type { MetadataRoute } from 'next'
import { PRIORITY_STATES } from '@/lib/data/states'
import { getIndexablePaths } from '@/lib/data/sitePaths'
import { getBlogPostBySlug } from '@/lib/data/blogPosts'

const BASE_URL = 'https://www.settlebrook.com'
const PRIORITY_STATE_SLUGS = new Set(PRIORITY_STATES.map((s) => s.slug))
const CAR_ACCIDENT_TIER1_SLUGS = new Set(['california', 'texas'])
const WORKERS_COMP_TIER1_SLUGS = new Set(['california', 'texas', 'florida'])

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>
interface PathMeta {
  lastModified: string
  changeFrequency: ChangeFrequency
  priority: number
}

// Real last content-change dates, sourced from `git log -1 --format=%aI -- <file>`
// as of 2026-09-24 (the day of the legal-accuracy fix sprint — commits cff534c,
// 93e2496 — and the 50-states/TTD-duration cleanup sprint that followed it).
const HOMEPAGE_LAST_MODIFIED = '2026-09-24'
const PAIN_SUFFERING_HUB_LAST_MODIFIED = '2026-11-26'
const PAIN_SUFFERING_GUIDE_LAST_MODIFIED = '2026-11-26'
const CAR_ACCIDENT_HUB_LAST_MODIFIED = '2026-11-26'
const WORKERS_COMP_HUB_LAST_MODIFIED = '2026-10-27'
const METHODOLOGY_LAST_MODIFIED = '2026-09-24'
const BLOG_INDEX_LAST_MODIFIED = '2026-12-11'
const BLOG_PPD_GUIDE_LAST_MODIFIED = '2026-10-27'
const BLOG_STATE_FARM_LAST_MODIFIED = '2026-10-27'
const ABOUT_LAST_MODIFIED = '2026-11-18'
const CONTACT_LAST_MODIFIED = '2026-11-18'
const PRIVACY_POLICY_LAST_MODIFIED = '2026-11-18'
const TERMS_OF_USE_LAST_MODIFIED = '2026-09-24'
const WORKERS_COMP_MAX_BENEFITS_LAST_MODIFIED = '2026-10-26'
const EDITORIAL_POLICY_LAST_MODIFIED = '2026-09-24'

// All state pages for a given tool share one template file, so they share
// that template's last-modified date until a state gets page-specific edits.
const PAIN_SUFFERING_STATE_LAST_MODIFIED = '2026-11-26'
const CAR_ACCIDENT_STATE_LAST_MODIFIED = '2026-11-26'
const WORKERS_COMP_STATE_LAST_MODIFIED = '2026-10-27'

// Sprint C1 (2026-09-25) rewrote these 6 states with page-specific editorial
// content, splitting them off from the shared template date above per the
// policy in the comment two lines up.
// Per-state overrides for the other two tools, same idea as the workers'
// comp map below: a state whose own content changed reports its own date.
// 2026-11-17: New York pages updated for L.2026 ch.58 Part EE (serious injury
// definition, CPLR 1411(b) fault bar, Ins. Law 5104(d) cap).
const PAIN_SUFFERING_STATE_LAST_MODIFIED_OVERRIDES: Record<string, string> = {
  'new-york': '2026-11-17',
}
const CAR_ACCIDENT_STATE_LAST_MODIFIED_OVERRIDES: Record<string, string> = {
  florida: '2026-11-17',
  'new-york': '2026-11-17',
}

const WORKERS_COMP_STATE_LAST_MODIFIED_OVERRIDES: Record<string, string> = {
  georgia: '2026-10-26',
  michigan: '2026-11-17',
  'new-jersey': '2026-10-26',
  virginia: '2026-10-26',
  // 2026-12-07: link added to the Colorado rates post.
  colorado: '2026-12-07',
  // 2026-11-26: link added to the Minnesota rates post.
  minnesota: '2026-11-26',
}

// Per-post lastModified — new posts default to their publish date unless
// listed here. Add an entry when a published post is materially edited.
const BLOG_POST_LAST_MODIFIED: Record<string, string> = {
  '/blog/injury-claim-calculator/': '2026-11-17',
  '/blog/minor-car-accident-settlement/': '2026-11-17',
  '/blog/workers-comp-weekly-benefit-calculator/': '2026-10-26',
  '/blog/diminished-value-claim/': '2026-09-24',
  '/blog/ppd-settlement-calculator-guide/': BLOG_PPD_GUIDE_LAST_MODIFIED,
  '/blog/state-farm-pain-and-suffering-calculator/': BLOG_STATE_FARM_LAST_MODIFIED,
  // 2026-11-17: Texas impairment rating payout chart added (matches MODIFIED_DATE in the post).
  '/blog/impairment-rating-payout-calculator/': '2026-11-17',
}

const STATIC_PATH_METADATA: Record<string, PathMeta> = {
  '/': { lastModified: HOMEPAGE_LAST_MODIFIED, changeFrequency: 'weekly', priority: 1.0 },
  '/pain-and-suffering-calculator/': { lastModified: PAIN_SUFFERING_HUB_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.9 },
  '/pain-and-suffering-calculator/guide/': { lastModified: PAIN_SUFFERING_GUIDE_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.85 },
  '/car-accident-settlement-calculator/': { lastModified: CAR_ACCIDENT_HUB_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.9 },
  '/workers-comp-settlement-calculator/': { lastModified: WORKERS_COMP_HUB_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.9 },
  '/methodology/': { lastModified: METHODOLOGY_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.7 },
  '/workers-comp-maximum-weekly-benefits-by-state/': { lastModified: WORKERS_COMP_MAX_BENEFITS_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.75 },
  '/editorial-policy/': { lastModified: EDITORIAL_POLICY_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.6 },
  '/blog/': { lastModified: BLOG_INDEX_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.6 },
  '/about/': { lastModified: ABOUT_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.6 },
  '/contact/': { lastModified: CONTACT_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.6 },
  '/privacy-policy/': { lastModified: PRIVACY_POLICY_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.4 },
  '/terms-of-use/': { lastModified: TERMS_OF_USE_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.4 },
}

function resolvePathMeta(path: string): PathMeta {
  const staticMeta = STATIC_PATH_METADATA[path]
  if (staticMeta) return staticMeta

  // Blog posts: an explicit override in BLOG_POST_LAST_MODIFIED wins (for
  // posts edited after publishing); otherwise the post's own publishDate from
  // lib/data/blogPosts.ts is used. Scheduled posts go live on their
  // publishDate during a daily rebuild, so their metadata must never depend
  // on a hand-maintained map — a missing entry here broke every production
  // build from 2026-09-27 (first scheduled post) onward.
  const blogLastModified = BLOG_POST_LAST_MODIFIED[path] ?? getBlogPostBySlug(path)?.publishDate
  if (blogLastModified) {
    return { lastModified: blogLastModified, changeFrequency: 'monthly', priority: 0.7 }
  }

  const painSufferingMatch = path.match(/^\/pain-and-suffering-calculator\/([^/]+)\/$/)
  if (painSufferingMatch) {
    const slug = painSufferingMatch[1]
    return {
      lastModified: PAIN_SUFFERING_STATE_LAST_MODIFIED_OVERRIDES[slug] ?? PAIN_SUFFERING_STATE_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: PRIORITY_STATE_SLUGS.has(slug) ? 0.8 : 0.7,
    }
  }

  const carAccidentMatch = path.match(/^\/car-accident-settlement-calculator\/([^/]+)\/$/)
  if (carAccidentMatch) {
    const slug = carAccidentMatch[1]
    return {
      lastModified: CAR_ACCIDENT_STATE_LAST_MODIFIED_OVERRIDES[slug] ?? CAR_ACCIDENT_STATE_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: CAR_ACCIDENT_TIER1_SLUGS.has(slug) ? 0.8 : 0.7,
    }
  }

  const workersCompMatch = path.match(/^\/workers-comp-settlement-calculator\/([^/]+)\/$/)
  if (workersCompMatch) {
    const slug = workersCompMatch[1]
    return {
      lastModified: WORKERS_COMP_STATE_LAST_MODIFIED_OVERRIDES[slug] ?? WORKERS_COMP_STATE_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: WORKERS_COMP_TIER1_SLUGS.has(slug) ? 0.8 : 0.7,
    }
  }

  // A path getIndexablePaths() produced that none of the patterns above
  // recognize is a real gap, not something to paper over with a default —
  // that silent-default is exactly the failure mode this refactor exists
  // to close off. Fail the build instead.
  throw new Error(
    `app/sitemap.ts: no metadata rule matches indexable path "${path}". ` +
    `Add one in resolvePathMeta() (or STATIC_PATH_METADATA / BLOG_POST_LAST_MODIFIED) ` +
    `before this page can appear in the sitemap.`,
  )
}

// Defense-in-depth: components/ads/AdsenseScript.tsx calls getIndexablePaths()
// directly, so it structurally cannot list a different set of pages than this
// file does. This assertion exists to catch the one way that guarantee could
// still be broken — a future edit to this file that filters, skips, or
// otherwise emits a different path set than getIndexablePaths() itself
// returned. It runs every time sitemap() runs, which Next.js does at build
// time to generate the static /sitemap.xml route, so a mismatch fails the build.
function assertPathsMatchIndexablePaths(sitemapPaths: string[]): void {
  const indexable = getIndexablePaths()
  const sitemapSet = new Set(sitemapPaths)
  const indexableSet = new Set(indexable)

  const missingFromSitemap = indexable.filter((p) => !sitemapSet.has(p))
  const extraInSitemap = sitemapPaths.filter((p) => !indexableSet.has(p))

  if (missingFromSitemap.length > 0 || extraInSitemap.length > 0) {
    throw new Error(
      'app/sitemap.ts: sitemap output diverged from lib/data/sitePaths.ts\'s ' +
      'getIndexablePaths() — the same function the AdSense allowlist uses. ' +
      (missingFromSitemap.length > 0 ? `Missing from sitemap: ${missingFromSitemap.join(', ')}. ` : '') +
      (extraInSitemap.length > 0 ? `Extra in sitemap, not in getIndexablePaths(): ${extraInSitemap.join(', ')}.` : ''),
    )
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = getIndexablePaths()

  assertPathsMatchIndexablePaths(paths)

  return paths.map((path) => {
    const meta = resolvePathMeta(path)
    return {
      url: `${BASE_URL}${path}`,
      lastModified: meta.lastModified,
      changeFrequency: meta.changeFrequency,
      priority: meta.priority,
    }
  })
}
