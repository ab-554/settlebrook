// ─────────────────────────────────────────────────────────────────────────────
// app/blog/colorado-workers-compensation-rates/page.tsx
// Blog post #13 — targets "colorado workers compensation rates". Search
// Console (Oct 26 – Nov 23, 2026) showed 46 impressions for that query
// landing on the Colorado state guide at position ~56; this post answers the
// rate-lookup intent directly, the same way the Minnesota rates post does.
//
// Every dollar figure below is from the Colorado Division of Workers'
// Compensation 2026 Max Benefits Order (effective July 1, 2026) and matches
// the already-verified Colorado section of
// app/workers-comp-settlement-calculator/[state]/page.tsx and
// lib/data/wcMaxBenefits2026.json. No prior-year figures are listed because
// only the current order has been read from the official source. The worked
// examples are arithmetic on the order's figures, not separate claims.
// Statute links go to Justia and are labelled "(statute text via Justia)",
// per the project's sourcing rule.
//
// Structure follows app/blog/minnesota-workers-compensation-rates/page.tsx:
//   • Relative canonical + relative OG/Twitter image paths (metadataBase in
//     app/layout.tsx supplies the https://www.settlebrook.com prefix)
//   • Article + FAQPage + BreadcrumbList JSON-LD inline
//   • No manual ad slots (Auto Ads only)
// ─────────────────────────────────────────────────────────────────────────────

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import BreadcrumbNav from '@/components/seo/BreadcrumbNav'
import EditorialLayout from '@/components/ui/EditorialLayout'
import CiteThisPage from '@/components/ui/CiteThisPage'
import BlogRail from '@/components/ui/BlogRail'
import { getBlogPostBySlug, isPostPublished, getPostDisplayDate } from '@/lib/data/blogPosts'

const canonicalUrl = '/blog/colorado-workers-compensation-rates/'
const PUBLISHED_DATE = getBlogPostBySlug(canonicalUrl)!.publishDate
const MODIFIED_DATE = PUBLISHED_DATE

const pageTitle = "Colorado Workers' Compensation Rates for 2026-2027"

const metaDescription =
  "Colorado work comp rates for injuries on or after July 1, 2026: $1,464.12 weekly maximum, the $459.45 scheduled rate, benefit caps, and worked examples."

// Sources, declared once so the body and the Sources list can't drift apart.
const MAX_BENEFITS_ORDER_URL = 'https://codwc.box.com/s/9def89oiq7q4z24v2y4axffrgfuehf5g'
const DOWC_URL = 'https://cdle.colorado.gov/dwc'
const CRS_8_42_103_URL = 'https://law.justia.com/codes/colorado/2021/title-8/article-42/section-8-42-103/'
const CRS_8_42_105_URL = 'https://law.justia.com/codes/colorado/title-8/labor-ii-workers-compensation-and-related-provisions/workers-compensation/article-42/section-8-42-105/'
const CRS_8_42_106_URL = 'https://law.justia.com/codes/colorado/title-8/labor-ii-workers-compensation-and-related-provisions/workers-compensation/article-42/section-8-42-106/'
const CRS_8_42_107_URL = 'https://law.justia.com/codes/colorado/title-8/labor-ii-workers-compensation-and-related-provisions/workers-compensation/article-42/section-8-42-107/'
const CRS_8_42_107_5_URL = 'https://law.justia.com/codes/colorado/2023/title-8/labor-ii-workers-compensation-and-related-provisions/workers-compensation/article-42/section-8-42-107-5-d-1/'
const CRS_8_42_111_URL = 'https://law.justia.com/codes/colorado/2021/title-8/article-42/section-8-42-111/'

export const metadata: Metadata = {
  title: pageTitle,
  description: metaDescription,
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: pageTitle,
    description: metaDescription,
    url: canonicalUrl,
    siteName: 'Settlebrook',
    locale: 'en_US',
    type: 'article',
    publishedTime: PUBLISHED_DATE,
    modifiedTime: MODIFIED_DATE,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: "Colorado Workers' Compensation Rates for 2026-2027 — Settlebrook",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: metaDescription,
    images: ['/og-image.png'],
  },
}

// ─── FAQ (one source for the visible section and the FAQPage JSON-LD) ─────────

const faqs = [
  {
    q: "What is the maximum workers' comp rate in Colorado for 2026-2027?",
    a: "For injuries on or after July 1, 2026, the maximum weekly rate for temporary total disability is $1,464.12, which is 91% of the state average weekly wage. It applies through June 30, 2027.",
  },
  {
    q: 'How much do I have to earn to get the Colorado maximum?',
    a: 'Temporary total disability is paid at 66 2/3% of your average weekly wage, so the $1,464.12 maximum is reached at a weekly wage of $2,196.18. Above that wage the check stays at the maximum.',
  },
  {
    q: 'When do Colorado work comp rates change?',
    a: "Every July 1. The Division of Workers' Compensation issues a Maximum Benefits Order that sets the weekly maximum and adjusts the scheduled impairment rate, the combined benefit caps and other limits for the following 12 months.",
  },
  {
    q: 'Is a scheduled injury paid at my own wage rate in Colorado?',
    a: 'No. Scheduled impairments such as an arm, hand, leg or foot are paid at a flat weekly rate set by the Division, not at two-thirds of your wage. For July 1, 2026 through June 30, 2027 that rate is $459.45 a week.',
  },
  {
    q: 'Does Colorado have a minimum weekly rate for temporary total disability?',
    a: "The 2026 Maximum Benefits Order does not publish a separate minimum dollar floor for temporary total disability. It does set a floor of $150.00 a week for whole-person permanent partial disability awards.",
  },
]

// ─── JSON-LD ──────────────────────────────────────────────────────────────────

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': `https://www.settlebrook.com${canonicalUrl}`,
  },
  headline: pageTitle,
  description: metaDescription,
  image: 'https://www.settlebrook.com/og-image.png',
  datePublished: PUBLISHED_DATE,
  dateModified: MODIFIED_DATE,
  author: {
    '@type': 'Organization',
    name: 'Settlebrook',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Settlebrook',
    logo: {
      '@type': 'ImageObject',
      url: 'https://www.settlebrook.com/logo.png',
    },
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: '/blog/' },
    { '@type': 'ListItem', position: 3, name: "Colorado Workers' Compensation Rates", item: canonicalUrl },
  ],
}

// ─── Shared inline styles (match the [state] editorial templates) ─────────────

const bodyStyle = { color: 'var(--ink-2)', lineHeight: '1.8', marginBottom: '18px' } as const
const linkStyle = { color: 'var(--primary)' } as const
const ruleStyle = { borderColor: 'var(--line)', margin: '36px 0' } as const
const strongStyle = { color: 'var(--ink)' } as const
const cellStyle = { color: 'var(--ink-2)' } as const

// ─── Rate table, from the DOWC 2026 Max Benefits Order ────────────────────────
// All rows apply to injuries on or after July 1, 2026, through June 30, 2027.

const rateRows = [
  { figure: 'Maximum weekly rate, temporary total disability', amount: '$1,464.12', note: '91% of the state average weekly wage' },
  { figure: 'Weekly wage needed to reach the maximum', amount: '$2,196.18', note: '$1,464.12 is two-thirds of this wage' },
  { figure: 'Scheduled impairment weekly rate', amount: '$459.45', note: 'Flat rate, not based on your wage' },
  { figure: 'Whole-person impairment weekly rate', amount: '$150.00 to $804.46', note: 'Your TTD rate, kept within this range' },
  { figure: 'Combined cap, whole-person rating of 19% or less', amount: '$202,297.46', note: 'Temporary disability plus permanent partial disability' },
  { figure: 'Combined cap, whole-person rating of 20% or more', amount: '$328,049.94', note: 'Temporary disability plus permanent partial disability' },
  { figure: 'Permanent total disability earnings threshold', amount: '$9,474.74 a year', note: 'Benefits can end if you earn, or can earn, more than this' },
]

export default function ColoradoWorkersCompensationRatesPost() {
  const post = getBlogPostBySlug(canonicalUrl)
  if (!post || !isPostPublished(post)) {
    notFound()
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <main className="min-h-screen">

        {/* ── PAGE HEADER ── */}
        <header className="hero-band">
          <div className="container-page py-8 sm:py-10">
            <BreadcrumbNav items={[
              { label: 'Home', href: '/' },
              { label: 'Blog', href: '/blog/' },
              { label: "Colorado Workers' Compensation Rates", href: canonicalUrl },
            ]} />
            <div className="mt-4 max-w-3xl">
              <h1 className="mt-1">
                Colorado Workers&rsquo; Compensation Rates for 2026-2027
              </h1>
              <p className="mt-3 text-sm" style={{ color: 'var(--ink-3)' }}>
                {getPostDisplayDate(post)} · Settlebrook Editorial ·{' '}
                <Link href="/methodology/" className="text-link">
                  How we verify
                </Link>
              </p>
            </div>
          </div>
        </header>

        {/* ── ARTICLE ── */}
        <div className="container-page py-10 sm:py-14">
          <EditorialLayout rootId="editorial-root" rail={<BlogRail currentSlug={canonicalUrl} />}>
          <article className="editorial">

            <p style={bodyStyle}>For a work injury on or after <strong style={strongStyle}>July 1, 2026</strong>, the Colorado workers&rsquo; compensation maximum for temporary total disability is <strong style={strongStyle}>$1,464.12 a week</strong>. The figure comes from the <a href={MAX_BENEFITS_ORDER_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>2026 Max Benefits Order</a> issued by the <a href={DOWC_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>Colorado Division of Workers&rsquo; Compensation (DOWC)</a>, and it applies through June 30, 2027.</p>
            <p style={bodyStyle}>Colorado has more than one &ldquo;rate&rdquo;. The weekly maximum governs wage-loss checks, a separate flat rate governs scheduled injuries such as a hand or a knee, and dollar caps limit the total paid on a claim. This page lists each figure for the 2026-2027 benefit year and shows how it turns into a payment. For deadlines, medical care and settlements, see our <Link href="/workers-comp-settlement-calculator/colorado/" style={linkStyle}>Colorado workers&rsquo; comp guide and calculator</Link>.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">Colorado Work Comp Rates at a Glance</h2>
            <p style={bodyStyle}>Every figure applies to injuries on or after July 1, 2026, through June 30, 2027.</p>
            <div className="overflow-x-auto" style={{ marginBottom: 18 }}>
              <table className="w-full text-sm" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th className="text-left py-2 pr-4" style={strongStyle}>Figure</th>
                    <th className="text-left py-2 pr-4" style={strongStyle}>2026-2027 amount</th>
                    <th className="text-left py-2" style={strongStyle}>What it means</th>
                  </tr>
                </thead>
                <tbody>
                  {rateRows.map((row) => (
                    <tr key={row.figure} style={{ borderBottom: '1px solid var(--line)' }}>
                      <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>{row.figure}</th>
                      <td className="py-2 pr-4" style={cellStyle}>{row.amount}</td>
                      <td className="py-2" style={cellStyle}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={bodyStyle}>Source: <a href={MAX_BENEFITS_ORDER_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>DOWC 2026 Max Benefits Order</a>.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">The Weekly Maximum for Wage-Loss Benefits</h2>
            <p style={bodyStyle}>Temporary total disability (TTD) pays 66 2/3% of your average weekly wage at the time of injury (<a href={CRS_8_42_105_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>C.R.S. § 8-42-105</a> (statute text via Justia)). That amount is capped at 91% of the state average weekly wage, which the 2026 order sets at $1,464.12 a week.</p>
            <p style={bodyStyle}>The same ceiling applies to two other benefits:</p>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li><strong style={strongStyle}>Temporary partial disability (TPD)</strong> pays 66 2/3% of the difference between your pre-injury wage and what you earn on restricted duty, subject to the same cap (<a href={CRS_8_42_106_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>C.R.S. § 8-42-106</a> (statute text via Justia)).</li>
              <li><strong style={strongStyle}>Permanent total disability (PTD)</strong> pays 66 2/3% of your average weekly wage, subject to the same weekly maximum, and is not cut off at a fixed number of weeks (<a href={CRS_8_42_111_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>C.R.S. § 8-42-111</a> (statute text via Justia)).</li>
            </ul>
            <p style={bodyStyle}>The order does not publish a separate minimum dollar floor for TTD the way some states do.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">How the Rate Becomes a Weekly Check</h2>
            <p style={bodyStyle}>The examples below use hypothetical wages and the rates for an injury on or after July 1, 2026.</p>
            <p style={bodyStyle}><strong style={strongStyle}>Example 1: weekly wage of $900</strong></p>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li>$900 × 2/3 = <strong style={{ color: 'var(--amber)' }}>$600.00 a week</strong></li>
              <li>That is under the maximum, so $600.00 is the rate.</li>
            </ul>
            <p style={bodyStyle}><strong style={strongStyle}>Example 2: weekly wage of $3,000</strong></p>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li>$3,000 × 2/3 = $2,000.00 before the cap</li>
              <li>The maximum is $1,464.12, so the check is <strong style={{ color: 'var(--amber)' }}>capped at $1,464.12 a week</strong>.</li>
              <li>Any weekly wage of $2,196.18 or more reaches the maximum.</li>
            </ul>
            <p style={bodyStyle}>To run your own wage, use the <Link href="/workers-comp-settlement-calculator/colorado/" style={linkStyle}>Colorado workers&rsquo; comp calculator</Link>. For how average weekly wage is built in general, see <Link href="/blog/workers-comp-weekly-benefit-calculator/" style={linkStyle}>how a workers&rsquo; comp weekly check is calculated</Link>.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">The Scheduled Impairment Rate: $459.45 a Week</h2>
            <p style={bodyStyle}>Permanent partial disability in Colorado splits into two tracks, and they use different rates (<a href={CRS_8_42_107_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>C.R.S. § 8-42-107</a> (statute text via Justia)).</p>
            <p style={bodyStyle}>For injuries on the statutory schedule (arms, hands, legs, feet, fingers, toes, eyes and hearing), the statute sets a number of weeks for a total loss and you are paid your impairment percentage of those weeks. The weekly amount is not two-thirds of your own wage. It is a flat rate the Division adjusts each year, and for 2026-2027 it is $459.45 a week no matter what you earned.</p>
            <p style={bodyStyle}><strong style={strongStyle}>Example 3: 20% impairment of a hand</strong></p>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li>A hand below the wrist is 104 scheduled weeks.</li>
              <li>104 weeks × 20% = 20.8 weeks</li>
              <li>20.8 weeks × $459.45 = <strong style={{ color: 'var(--amber)' }}>$9,556.56</strong></li>
            </ul>
            <p style={bodyStyle}>A worker earning $900 a week and a worker earning $3,000 a week receive the same $9,556.56 for that rating, because the wage is not part of the scheduled formula.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">The Whole-Person Rate: $150.00 to $804.46 a Week</h2>
            <p style={bodyStyle}>Injuries that are not on the schedule, which covers most spine and internal conditions, are rated as a percentage of the whole person. The rating is multiplied by an age factor and by 400 weeks, and the result is paid at your TTD rate, kept within a floor and ceiling the Division sets each year: $150.00 to $804.46 a week for 2026-2027 (<a href={CRS_8_42_107_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>C.R.S. § 8-42-107(8)</a> (statute text via Justia); <a href={MAX_BENEFITS_ORDER_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>DOWC 2026 Max Benefits Order</a>).</p>
            <p style={bodyStyle}>The age factor runs from 1.80 for a worker age 20 or younger down to 1.00 at age 60 or older.</p>
            <p style={bodyStyle}><strong style={strongStyle}>Example 4: 10% whole-person rating, age 60, weekly wage of $1,200</strong></p>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li>10% × 1.00 age factor × 400 weeks = 40 weeks</li>
              <li>TTD rate: $1,200 × 2/3 = $800.00, which is inside the $150.00 to $804.46 range</li>
              <li>40 weeks × $800.00 = <strong style={{ color: 'var(--amber)' }}>$32,000.00</strong></li>
            </ul>
            <p style={bodyStyle}>If the same worker earned $2,000 a week, the TTD rate of $1,333.33 would be above the range, so the award would be paid at the $804.46 ceiling: 40 weeks × $804.46 = $32,178.40.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">The Combined Benefit Caps</h2>
            <p style={bodyStyle}>Colorado limits the combined total of temporary disability and permanent partial disability on a claim, with the limit tied to the whole-person impairment rating (<a href={CRS_8_42_107_5_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>C.R.S. § 8-42-107.5</a> (statute text via Justia)). For 2026-2027 the caps are:</p>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li><strong style={strongStyle}>$202,297.46</strong> for a whole-person rating of 19% or less</li>
              <li><strong style={strongStyle}>$328,049.94</strong> for a whole-person rating of 20% or more</li>
            </ul>
            <p style={bodyStyle}>The caps matter most on long claims at a high weekly rate. At the $1,464.12 maximum, about 138 weeks of TTD alone would reach the lower cap ($202,297.46 ÷ $1,464.12).</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">Waiting Period and How Long Checks Last</h2>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li><strong style={strongStyle}>Waiting period.</strong> The first 3 days off work are unpaid. If the disability lasts more than two weeks, payment reaches back to the first day off (<a href={CRS_8_42_103_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>C.R.S. § 8-42-103</a> (statute text via Justia)).</li>
              <li><strong style={strongStyle}>Duration.</strong> Colorado does not cap TTD at a set number of weeks. Checks continue until you reach maximum medical improvement, return to regular or modified work, or receive a written release to return to regular work (<a href={CRS_8_42_105_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>C.R.S. § 8-42-105</a> (statute text via Justia)).</li>
              <li><strong style={strongStyle}>Permanent total disability.</strong> Under the 2026 order, PTD can be terminated if the worker earns, or is shown capable of earning, more than $9,474.74 a year.</li>
            </ul>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">When the Rates Change</h2>
            <p style={bodyStyle}>The Division issues a new Maximum Benefits Order each year, effective July 1. The figures on this page stay in force for injuries through June 30, 2027. For an injury before July 1, 2026, the order for that earlier benefit year applies; confirm that figure with the Division, since this page lists only the current order.</p>
            <p style={bodyStyle}>Other states update on different dates, so a &ldquo;2026 rate&rdquo; means different months in different places. Our <Link href="/workers-comp-maximum-weekly-benefits-by-state/" style={linkStyle}>50-state table of maximum weekly benefits</Link> lists each state&rsquo;s figure with its effective period, and the <Link href="/blog/minnesota-workers-compensation-rates/" style={linkStyle}>Minnesota rates page</Link> shows how an October 1 state handles the same question.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">Frequently Asked Questions</h2>
            {faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="heading-display h3-editorial">{faq.q}</h3>
                <p style={bodyStyle}>{faq.a}</p>
              </div>
            ))}

            <hr style={ruleStyle} />

            <p style={{ ...bodyStyle, fontSize: '15px' }}><em>This article is for general information only and is not legal, medical, or financial advice. Settlebrook is not a law firm. Colorado rates change every July 1; confirm the figure for your date of injury with the Colorado Division of Workers&rsquo; Compensation or a licensed Colorado attorney before relying on it for a real claim.</em></p>

            <h2 className="heading-display h2-editorial">Sources</h2>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li><a href={MAX_BENEFITS_ORDER_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>Colorado DOWC: 2026 Max Benefits Order (effective July 1, 2026)</a></li>
              <li><a href={DOWC_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>Colorado Department of Labor and Employment: Division of Workers&rsquo; Compensation</a></li>
              <li><a href={CRS_8_42_103_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>C.R.S. § 8-42-103 (waiting period)</a> (statute text via Justia)</li>
              <li><a href={CRS_8_42_105_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>C.R.S. § 8-42-105 (temporary total disability)</a> (statute text via Justia)</li>
              <li><a href={CRS_8_42_106_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>C.R.S. § 8-42-106 (temporary partial disability)</a> (statute text via Justia)</li>
              <li><a href={CRS_8_42_107_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>C.R.S. § 8-42-107 (permanent partial disability)</a> (statute text via Justia)</li>
              <li><a href={CRS_8_42_107_5_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>C.R.S. § 8-42-107.5 (combined benefit caps)</a> (statute text via Justia)</li>
              <li><a href={CRS_8_42_111_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>C.R.S. § 8-42-111 (permanent total disability)</a> (statute text via Justia)</li>
            </ul>

          </article>

          {/* Citation block — title, editorial byline, canonical URL, review stamp */}
          <CiteThisPage title={pageTitle} path={canonicalUrl} reviewed={getPostDisplayDate(post)} className="mt-10" />
          </EditorialLayout>
        </div>

      </main>
    </>
  )
}
