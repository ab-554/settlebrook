// ─────────────────────────────────────────────────────────────────────────────
// app/blog/workers-comp-back-injury-settlement/page.tsx
// Blog post #18 — targets "workers comp back injury settlement" (about 260
// searches a month per the keyword tool; no page covered it). Supporting
// article for the workers' comp calculator.
//
// No new legal figures. Each state's method and 2026 figures are the ones
// already verified for lib/data/ppdSchedules2026.ts and the state pages:
// Texas IIBs, Georgia's 300-week body-as-a-whole entry and $800 cap,
// Colorado's whole-person formula, range and combined caps (2026 Max Benefits
// Order), and Minnesota's Table B. Colorado's age-factor table is only
// confirmed at its endpoints, so the example uses the 1.00 factor (age 60+)
// and says so. Worked examples are arithmetic on a hypothetical wage and
// rating. No settlement averages, per the project's sourcing rule.
//
// Generated from the shared post scaffolding (see
// app/blog/realistic-settlement-calculator/page.tsx for the pattern).
// ─────────────────────────────────────────────────────────────────────────────

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import BreadcrumbNav from '@/components/seo/BreadcrumbNav'
import EditorialLayout from '@/components/ui/EditorialLayout'
import CiteThisPage from '@/components/ui/CiteThisPage'
import BlogRail from '@/components/ui/BlogRail'
import { getBlogPostBySlug, isPostPublished, getPostDisplayDate } from '@/lib/data/blogPosts'

const canonicalUrl = '/blog/workers-comp-back-injury-settlement/'
const PUBLISHED_DATE = getBlogPostBySlug(canonicalUrl)!.publishDate
const MODIFIED_DATE = PUBLISHED_DATE

const pageTitle = "Workers' Comp Back Injury Settlement: How It Is Calculated"

const metaDescription =
  "Why a back injury has no scheduled weeks, how Texas, Georgia, Colorado and Minnesota pay a whole-body rating in 2026, and a 10% rating worked out."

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
        alt: "Workers' Comp Back Injury Settlement: How It Is Calculated — Settlebrook",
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
    q: "How is a workers' comp back injury settlement calculated?",
    a: "The permanent part is based on a whole-body impairment rating, because the back is not on state body-part schedules. Each state converts that rating differently: Texas pays three weeks per percentage point, Georgia applies the rating to 300 weeks, Colorado uses an age factor and 400 weeks, and Minnesota pays a lump sum from a table.",
  },
  {
    q: "Is there an average workers' comp settlement for a back injury?",
    a: "No reliable public average exists, and figures quoted online are rarely sourced. What can be calculated is the statutory benefit for your rating, wage and state. A negotiated settlement may be higher or lower because it can also cover disputed issues and future medical care.",
  },
  {
    q: "Why isn't the back on the workers' comp schedule?",
    a: "State schedules assign weeks to parts that can be measured as a loss of use of a member, such as an arm, hand, leg, foot, eye or hearing. The spine is rated against the whole body instead, so states use a whole-person or whole-body method for it.",
  },
  {
    q: "Does workers' comp pay pain and suffering for a back injury?",
    a: "No. Workers' comp pays medical care, wage replacement and permanent disability benefits set by statute. Pain and suffering is only available in a personal injury claim against someone other than your employer.",
  },
  {
    q: "Does back surgery increase a workers' comp settlement?",
    a: "Surgery is paid as medical care and is not deducted from your disability benefits. It can lead to a higher impairment rating, and the rating drives the permanent benefit. There is no fixed amount added for surgery.",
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
    { '@type': 'ListItem', position: 3, name: "Workers' Comp Back Injury Settlement", item: canonicalUrl },
  ],
}

// ─── Shared inline styles (match the [state] editorial templates) ─────────────

const bodyStyle = { color: 'var(--ink-2)', lineHeight: '1.8', marginBottom: '18px' } as const
const linkStyle = { color: 'var(--primary)' } as const
const ruleStyle = { borderColor: 'var(--line)', margin: '36px 0' } as const
const strongStyle = { color: 'var(--ink)' } as const
const cellStyle = { color: 'var(--ink-2)' } as const

export default function WorkersCompBackInjurySettlementPost() {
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
              { label: "Workers' Comp Back Injury Settlement", href: canonicalUrl },
            ]} />
            <div className="mt-4 max-w-3xl">
              <h1 className="mt-1">
                {pageTitle}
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

            <p style={bodyStyle}>A back injury is one of the hardest workers&rsquo; comp claims to put a number on, because the back is not on the body-part schedules most states use. A hand or a leg has a set number of weeks. A spine does not. States handle the back through a whole-body or whole-person rating instead, and each state turns that rating into money its own way.</p>
            <p style={bodyStyle}>This page shows how four states do it, using figures we have verified against the statute or the state agency, and works one example through each. For your own wage and rating, use the <Link href="/workers-comp-settlement-calculator/" style={linkStyle}>workers&rsquo; comp settlement calculator</Link>.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">Why the Back Is Treated Differently</h2>
            <p style={bodyStyle}>State schedules list arms, hands, legs, feet, fingers, toes, eyes and hearing. An injury to one of those is paid as a share of that body part&rsquo;s weeks. The back and neck are not on those lists, so a lasting back impairment is rated against the whole body. Our <Link href="/blog/workers-comp-settlement-chart/" style={linkStyle}>settlement chart by body part</Link> shows the schedules side by side.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">How Four States Pay a Back Impairment</h2>
            <div className="overflow-x-auto" style={{ marginBottom: 18 }}>
              <table className="w-full text-sm" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th className="text-left py-2 pr-4" style={strongStyle}>State</th>
                    <th className="text-left py-2 pr-4" style={strongStyle}>Method for a back injury</th>
                    <th className="text-left py-2 pr-4" style={strongStyle}>2026 figures</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Texas</th>
                    <td className="py-2 pr-4" style={cellStyle}>3 weeks of benefits per percentage point of impairment, at 70% of average weekly wage</td>
                    <td className="py-2 pr-4" style={cellStyle}>Maximum $920 a week, minimum $197, for injuries Oct. 1, 2026 to Sept. 30, 2027</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Georgia</th>
                    <td className="py-2 pr-4" style={cellStyle}>Rating × 300 weeks for disability to the body as a whole, at 2/3 of average weekly wage</td>
                    <td className="py-2 pr-4" style={cellStyle}>Maximum $800 a week</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Colorado</th>
                    <td className="py-2 pr-4" style={cellStyle}>Rating × an age factor × 400 weeks, at your temporary total disability rate</td>
                    <td className="py-2 pr-4" style={cellStyle}>Rate kept between $150.00 and $804.46 a week for July 1, 2026 to June 30, 2027</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Minnesota</th>
                    <td className="py-2 pr-4" style={cellStyle}>Rating × a dollar amount from a statutory table, paid as a lump sum</td>
                    <td className="py-2 pr-4" style={cellStyle}>For injuries on or after Oct. 1, 2026: $146,297 for ratings from 5.5% to under 10.5%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={bodyStyle}>Sources: <a href="https://tdi.texas.gov/wc/employee/impairmentben.html" target="_blank" rel="noopener noreferrer" style={linkStyle}>Texas Department of Insurance</a>; <a href="https://sbwc.georgia.gov/document/publication/provisionspdf/download" target="_blank" rel="noopener noreferrer" style={linkStyle}>Georgia SBWC, Summary of Provisions</a> (O.C.G.A. § 34-9-263); <a href="https://law.justia.com/codes/colorado/title-8/labor-ii-workers-compensation-and-related-provisions/workers-compensation/article-42/section-8-42-107/" target="_blank" rel="noopener noreferrer" style={linkStyle}>C.R.S. § 8-42-107(8)</a> (statute text via Justia) and the <a href="https://codwc.box.com/s/9def89oiq7q4z24v2y4axffrgfuehf5g" target="_blank" rel="noopener noreferrer" style={linkStyle}>DOWC 2026 Max Benefits Order</a>; <a href="https://www.revisor.mn.gov/statutes/cite/176.101" target="_blank" rel="noopener noreferrer" style={linkStyle}>Minn. Stat. § 176.101, subd. 2a</a>.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">Worked Example: A 10% Back Rating in Each State</h2>
            <p style={bodyStyle}>These use a hypothetical average weekly wage of $900 and a 10% whole-body rating. They show the arithmetic and are not estimates for a real claim.</p>
            <div className="overflow-x-auto" style={{ marginBottom: 18 }}>
              <table className="w-full text-sm" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th className="text-left py-2 pr-4" style={strongStyle}>State</th>
                    <th className="text-left py-2 pr-4" style={strongStyle}>Calculation</th>
                    <th className="text-left py-2 pr-4" style={strongStyle}>Permanent partial disability</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Colorado</th>
                    <td className="py-2 pr-4" style={cellStyle}>10% × 1.00 age factor × 400 = 40 weeks, at $600.00 a week</td>
                    <td className="py-2 pr-4" style={cellStyle}>$24,000.00</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Texas</th>
                    <td className="py-2 pr-4" style={cellStyle}>10 × 3 = 30 weeks, at 70% × $900 = $630.00 a week</td>
                    <td className="py-2 pr-4" style={cellStyle}>$18,900.00</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Georgia</th>
                    <td className="py-2 pr-4" style={cellStyle}>10% × 300 = 30 weeks, at 2/3 × $900 = $600.00 a week</td>
                    <td className="py-2 pr-4" style={cellStyle}>$18,000.00</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Minnesota</th>
                    <td className="py-2 pr-4" style={cellStyle}>10% × $146,297</td>
                    <td className="py-2 pr-4" style={cellStyle}>$14,629.70</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={bodyStyle}>Two notes on those rows. Colorado&rsquo;s age factor runs from 1.80 for a worker age 20 or younger down to 1.00 at age 60 or older, so the example uses a worker aged 60 and a younger worker would receive more weeks. Minnesota&rsquo;s figure is for an injury on or after October 1, 2026; the same rating for an injury earlier in 2026 uses a lower table.</p>
            <p style={bodyStyle}>The spread is the point. One rating and one wage produce four different amounts, from $14,629.70 to $24,000, because the four states built different formulas.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">Limits That Apply to Back Claims</h2>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li><strong style={strongStyle}>Colorado caps the total.</strong> Temporary disability plus permanent partial disability on a whole-person claim cannot exceed $202,297.46 for a rating of 19% or less, or $328,049.94 for 20% or more, in 2026-2027.</li>
              <li><strong style={strongStyle}>Georgia caps the weekly rate at $800</strong> however high the wage.</li>
              <li><strong style={strongStyle}>Texas caps the rate at $920</strong> for the current benefit year, and the weeks are fixed at three per point.</li>
            </ul>
            <p style={bodyStyle}>See the <Link href="/workers-comp-settlement-calculator/colorado/" style={linkStyle}>Colorado</Link>, <Link href="/workers-comp-settlement-calculator/georgia/" style={linkStyle}>Georgia</Link>, <Link href="/workers-comp-settlement-calculator/texas/" style={linkStyle}>Texas</Link> and <Link href="/workers-comp-settlement-calculator/minnesota/" style={linkStyle}>Minnesota</Link> pages for each state&rsquo;s full rules, and the <Link href="/blog/colorado-workers-compensation-rates/" style={linkStyle}>Colorado</Link> and <Link href="/blog/minnesota-workers-compensation-rates/" style={linkStyle}>Minnesota</Link> rate pages for the current weekly maximums.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">What the Rating Does Not Cover</h2>
            <p style={bodyStyle}>Permanent partial disability is one part of a back claim. The rest is usually larger than people expect:</p>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li><strong style={strongStyle}>Temporary disability</strong> paid while you were off work, calculated separately. See <Link href="/blog/workers-comp-weekly-benefit-calculator/" style={linkStyle}>how the weekly check is calculated</Link>.</li>
              <li><strong style={strongStyle}>Medical care,</strong> including surgery, injections and therapy, and whether treatment stays open in the future.</li>
              <li><strong style={strongStyle}>Ability to return to work.</strong> A back injury that prevents a return to the old job can raise issues beyond the rating, including retraining or, in the most serious cases, permanent total disability.</li>
            </ul>
            <p style={bodyStyle}>A settlement can also resolve disputes about the rating or about future care for one figure, which is why it may not match the arithmetic above. There is no reliable published average for back injury settlements, so we do not quote one. <Link href="/blog/mmi-settlement-calculator/" style={linkStyle}>What workers&rsquo; comp pays after MMI</Link> explains when those numbers become known.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">If Your State Is Not Listed</h2>
            <p style={bodyStyle}>We have shown only the four states where we have confirmed the back-injury method against an official source. Other states use their own approach, and some base the benefit on lost earning capacity instead of a rating. Check your state agency&rsquo;s rules, or use the <Link href="/workers-comp-settlement-calculator/" style={linkStyle}>calculator</Link> for the states we cover.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">Frequently Asked Questions</h2>
            {faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="heading-display h3-editorial">{faq.q}</h3>
                <p style={bodyStyle}>{faq.a}</p>
              </div>
            ))}

            <hr style={ruleStyle} />

            <p style={{ ...bodyStyle, fontSize: '15px' }}><em>This article is for general information only and is not legal, medical, or financial advice. Settlebrook is not a law firm. Workers&rsquo; compensation schedules, rates and effective periods change, and impairment ratings are decided case by case. Confirm current figures with your state&rsquo;s workers&rsquo; compensation agency and talk to a licensed attorney in your state before relying on any number here for a real claim.</em></p>

            <h2 className="heading-display h2-editorial">Sources</h2>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li><a href="https://tdi.texas.gov/wc/employee/impairmentben.html" target="_blank" rel="noopener noreferrer" style={linkStyle}>Texas Department of Insurance: Impairment Income Benefits</a></li>
              <li><a href="https://tdi.texas.gov/wc/employee/maxminbens.html" target="_blank" rel="noopener noreferrer" style={linkStyle}>Texas Department of Insurance: Maximum and Minimum Weekly Benefits</a></li>
              <li><a href="https://sbwc.georgia.gov/document/publication/provisionspdf/download" target="_blank" rel="noopener noreferrer" style={linkStyle}>Georgia State Board of Workers&rsquo; Compensation: Summary of Provisions (O.C.G.A. § 34-9-263)</a></li>
              <li><a href="https://law.justia.com/codes/colorado/title-8/labor-ii-workers-compensation-and-related-provisions/workers-compensation/article-42/section-8-42-107/" target="_blank" rel="noopener noreferrer" style={linkStyle}>C.R.S. § 8-42-107</a> (statute text via Justia)</li>
              <li><a href="https://codwc.box.com/s/9def89oiq7q4z24v2y4axffrgfuehf5g" target="_blank" rel="noopener noreferrer" style={linkStyle}>Colorado Division of Workers&rsquo; Compensation: 2026 Max Benefits Order</a></li>
              <li><a href="https://www.revisor.mn.gov/statutes/cite/176.101" target="_blank" rel="noopener noreferrer" style={linkStyle}>Minn. Stat. § 176.101, subd. 2a</a></li>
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
