// ─────────────────────────────────────────────────────────────────────────────
// app/blog/knee-injury-settlement-calculator/page.tsx
// Blog post #16 — targets "knee injury settlement calculator" (about 320
// searches a month per the keyword tool; no page covered it). Supporting
// article for the workers' comp and pain and suffering calculators.
//
// No new legal figures. Leg weeks, rate rules and 2026 maximums are the ones
// already verified for lib/data/ppdSchedules2026.ts and the settlement chart
// post (/blog/workers-comp-settlement-chart/). The statement that a knee is
// generally rated against the leg entry is hedged, because how a knee rating
// is assigned is state- and case-specific. Worked examples are arithmetic on
// hypothetical wages and ratings. No settlement averages, per the project's
// sourcing rule.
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

const canonicalUrl = '/blog/knee-injury-settlement-calculator/'
const PUBLISHED_DATE = getBlogPostBySlug(canonicalUrl)!.publishDate
const MODIFIED_DATE = PUBLISHED_DATE

const pageTitle = "Knee Injury Settlement Calculator: Work Injury vs. Accident"

const metaDescription =
  "What a knee injury pays: workers' comp weeks for a leg in six states with 2026 rates, a 20% rating worked out, and how an accident claim is valued."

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
        alt: "Knee Injury Settlement Calculator: Work Injury vs. Accident — Settlebrook",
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
    q: "How much is a knee injury worth in workers' comp?",
    a: "There is no set amount. Most states that use a schedule rate the knee as a percentage of the leg and pay that share of the leg's weeks at the state's weekly rate. A 20% rating is 57.6 weeks in New York and 35 weeks in Virginia, so the same injury pays different amounts in different states.",
  },
  {
    q: "How many weeks is a leg worth in workers' comp?",
    a: "It depends on the state: 315 weeks in New Jersey, 288 in New York, 225 in Georgia, 215 in Michigan, 208 in Colorado for a leg at the hip, and 175 in Virginia. Multiply by your percentage of loss for your own weeks.",
  },
  {
    q: "Does workers' comp pay pain and suffering for a knee injury?",
    a: "No. Workers' comp pays medical care, wage replacement and permanent disability benefits set by statute. Pain and suffering is only available in a personal injury claim against someone other than your employer.",
  },
  {
    q: "How is a knee injury from a car accident valued?",
    a: "As a personal injury claim. Medical costs and lost wages are added together and multiplied by a factor tied to the severity of the injury to estimate pain and suffering. The result is reduced by your share of fault and can be limited by the at-fault driver's policy limit.",
  },
  {
    q: "Does knee surgery increase a settlement?",
    a: "Surgery adds documented medical cost and can support a higher impairment rating or severity level, and both feed the formulas. There is no fixed amount added for surgery, and we do not publish averages because no reliable public figure exists.",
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
    { '@type': 'ListItem', position: 3, name: "Knee Injury Settlement Calculator", item: canonicalUrl },
  ],
}

// ─── Shared inline styles (match the [state] editorial templates) ─────────────

const bodyStyle = { color: 'var(--ink-2)', lineHeight: '1.8', marginBottom: '18px' } as const
const linkStyle = { color: 'var(--primary)' } as const
const ruleStyle = { borderColor: 'var(--line)', margin: '36px 0' } as const
const strongStyle = { color: 'var(--ink)' } as const
const cellStyle = { color: 'var(--ink-2)' } as const

export default function KneeInjurySettlementCalculatorPost() {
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
              { label: "Knee Injury Settlement Calculator", href: canonicalUrl },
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

            <p style={bodyStyle}>There is no fixed dollar amount for a knee injury. What it pays depends on which system the claim is in. If you were hurt at work, the knee is paid under your state&rsquo;s workers&rsquo; compensation rules, usually as a percentage of the weeks the state assigns to a leg. If someone else caused the injury, in a car accident or a fall, the claim is valued like any personal injury claim, with medical costs, lost wages and pain and suffering.</p>
            <p style={bodyStyle}>This page covers both. For a work injury, start with the <Link href="/workers-comp-settlement-calculator/" style={linkStyle}>workers&rsquo; comp settlement calculator</Link>. For an injury someone else caused, use the <Link href="/pain-and-suffering-calculator/" style={linkStyle}>pain and suffering calculator</Link> or the <Link href="/car-accident-settlement-calculator/" style={linkStyle}>car accident settlement calculator</Link>.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">Knee Injury at Work: Weeks for a Leg, by State</h2>
            <p style={bodyStyle}>State schedules list the leg, not the knee. A lasting knee impairment is generally rated as a percentage loss of the leg, and that percentage is applied to the leg&rsquo;s scheduled weeks. The rating doctor and your state&rsquo;s rules decide the exact entry, so confirm with your state agency how a knee rating is assigned in your case.</p>
            <p style={bodyStyle}>These are the leg figures for the six schedule states we have verified against the statute or the state&rsquo;s own schedule, with the weeks a 20% rating produces:</p>
            <div className="overflow-x-auto" style={{ marginBottom: 18 }}>
              <table className="w-full text-sm" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th className="text-left py-2 pr-4" style={strongStyle}>State</th>
                    <th className="text-left py-2 pr-4" style={strongStyle}>Weeks for a leg (100% loss)</th>
                    <th className="text-left py-2 pr-4" style={strongStyle}>Weeks at a 20% rating</th>
                    <th className="text-left py-2 pr-4" style={strongStyle}>How the weekly amount is set</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>New Jersey</th>
                    <td className="py-2 pr-4" style={cellStyle}>315</td>
                    <td className="py-2 pr-4" style={cellStyle}>63</td>
                    <td className="py-2 pr-4" style={cellStyle}>A state dollar table keyed to total weeks, not your wage</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>New York</th>
                    <td className="py-2 pr-4" style={cellStyle}>288</td>
                    <td className="py-2 pr-4" style={cellStyle}>57.6</td>
                    <td className="py-2 pr-4" style={cellStyle}>2/3 of average weekly wage, up to the state maximum</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Georgia</th>
                    <td className="py-2 pr-4" style={cellStyle}>225</td>
                    <td className="py-2 pr-4" style={cellStyle}>45</td>
                    <td className="py-2 pr-4" style={cellStyle}>2/3 of average weekly wage, up to $800 a week</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Michigan</th>
                    <td className="py-2 pr-4" style={cellStyle}>215</td>
                    <td className="py-2 pr-4" style={cellStyle}>43</td>
                    <td className="py-2 pr-4" style={cellStyle}>80% of after-tax average weekly wage</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Colorado (leg at hip)</th>
                    <td className="py-2 pr-4" style={cellStyle}>208</td>
                    <td className="py-2 pr-4" style={cellStyle}>41.6</td>
                    <td className="py-2 pr-4" style={cellStyle}>A flat $459.45 a week for 2026-2027</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Virginia</th>
                    <td className="py-2 pr-4" style={cellStyle}>175</td>
                    <td className="py-2 pr-4" style={cellStyle}>35</td>
                    <td className="py-2 pr-4" style={cellStyle}>2/3 of average weekly wage, up to the state maximum</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={bodyStyle}>Two of the states we cover do not use a body-part schedule at all. <Link href="/workers-comp-settlement-calculator/texas/" style={linkStyle}>Texas</Link> pays three weeks of impairment income benefits for each percentage point of whole-body impairment. <Link href="/workers-comp-settlement-calculator/minnesota/" style={linkStyle}>Minnesota</Link> pays a lump sum from a dollar table keyed to a whole-body percentage.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">Worked Examples: A 20% Knee Rating</h2>
            <p style={bodyStyle}>These use a hypothetical average weekly wage of $900, which gives a weekly rate of $600 in the two-thirds states. They show the arithmetic and are not estimates for a real claim.</p>
            <div className="overflow-x-auto" style={{ marginBottom: 18 }}>
              <table className="w-full text-sm" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th className="text-left py-2 pr-4" style={strongStyle}>State</th>
                    <th className="text-left py-2 pr-4" style={strongStyle}>Weeks</th>
                    <th className="text-left py-2 pr-4" style={strongStyle}>Weekly rate</th>
                    <th className="text-left py-2 pr-4" style={strongStyle}>Permanent partial disability</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>New York</th>
                    <td className="py-2 pr-4" style={cellStyle}>57.6</td>
                    <td className="py-2 pr-4" style={cellStyle}>$600.00</td>
                    <td className="py-2 pr-4" style={cellStyle}>$34,560.00</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Georgia</th>
                    <td className="py-2 pr-4" style={cellStyle}>45</td>
                    <td className="py-2 pr-4" style={cellStyle}>$600.00</td>
                    <td className="py-2 pr-4" style={cellStyle}>$27,000.00</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Virginia</th>
                    <td className="py-2 pr-4" style={cellStyle}>35</td>
                    <td className="py-2 pr-4" style={cellStyle}>$600.00</td>
                    <td className="py-2 pr-4" style={cellStyle}>$21,000.00</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Colorado</th>
                    <td className="py-2 pr-4" style={cellStyle}>41.6</td>
                    <td className="py-2 pr-4" style={cellStyle}>$459.45 (flat)</td>
                    <td className="py-2 pr-4" style={cellStyle}>$19,113.12</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={bodyStyle}>The same rating pays $34,560 in New York and $19,113.12 in Colorado. Nothing about the knee is different. New York assigns more weeks to a leg and pays a share of your wage, while Colorado pays one flat rate to every worker.</p>
            <p style={bodyStyle}>Michigan and New Jersey are left out of the dollar table on purpose. Michigan&rsquo;s rate depends on your after-tax wage, and New Jersey&rsquo;s comes from a state table keyed to the total weeks awarded. Use the <Link href="/workers-comp-settlement-calculator/michigan/" style={linkStyle}>Michigan</Link> and <Link href="/workers-comp-settlement-calculator/new-jersey/" style={linkStyle}>New Jersey</Link> calculators for the weeks, and your benefit notice or the state&rsquo;s schedule for the rate.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">What Else a Work Knee Claim Includes</h2>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li><strong style={strongStyle}>Temporary disability.</strong> Weekly checks while you are off work recovering, calculated separately. See <Link href="/blog/workers-comp-weekly-benefit-calculator/" style={linkStyle}>how the weekly check is calculated</Link>.</li>
              <li><strong style={strongStyle}>Medical care.</strong> Treatment for the knee, including surgery and therapy, is paid by the insurer and is not taken out of the permanent disability award.</li>
              <li><strong style={strongStyle}>The rating itself.</strong> The percentage is the most disputed number in the claim, because every point changes the weeks. See <Link href="/blog/impairment-rating-payout-calculator/" style={linkStyle}>how an impairment rating becomes dollars</Link>.</li>
            </ul>
            <p style={bodyStyle}>Workers&rsquo; comp does not pay for pain and suffering. That is the main difference from the next section.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">Knee Injury Someone Else Caused</h2>
            <p style={bodyStyle}>If another driver, a property owner or anyone other than your employer caused the injury, the claim is a personal injury claim. Our calculators estimate it with the multiplier method, published on the <Link href="/methodology/" style={linkStyle}>methodology page</Link>: medical costs and lost wages are added together, and that sum is multiplied by a severity factor from 1.5 to 5.0 to estimate pain and suffering.</p>
            <p style={bodyStyle}><strong style={strongStyle}>Example with hypothetical inputs.</strong> Medical bills of $18,000 and lost wages of $6,000 make a base of $24,000. If you select the Serious level (3.5), pain and suffering is estimated at $84,000 and the total at $108,000, before any reduction for your share of fault.</p>
            <p style={bodyStyle}>Three inputs move a knee estimate the most:</p>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li><strong style={strongStyle}>Future medical care.</strong> A knee that will need further treatment has a cost that belongs in the estimate. Enter only what a doctor has documented.</li>
              <li><strong style={strongStyle}>The severity level.</strong> Choose the level your medical records support, and run the estimate one level lower to see the spread.</li>
              <li><strong style={strongStyle}>Fault and insurance.</strong> Your share of fault reduces the total, and the at-fault party&rsquo;s policy limit can cap what is paid. See <Link href="/blog/bodily-injury-settlement-calculator/" style={linkStyle}>how a bodily injury claim is valued</Link>.</li>
            </ul>
            <p style={bodyStyle}>An estimate is a starting point. <Link href="/blog/realistic-settlement-calculator/" style={linkStyle}>How realistic a settlement estimate is</Link> explains what no calculator can see.</p>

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
              <li><a href="https://www.nysenate.gov/legislation/laws/WKC/15" target="_blank" rel="noopener noreferrer" style={linkStyle}>New York Workers&rsquo; Compensation Law § 15(3)</a></li>
              <li><a href="https://www.wcb.ny.gov/content/main/SubjectNos/sn046_1805.jsp" target="_blank" rel="noopener noreferrer" style={linkStyle}>New York Workers&rsquo; Compensation Board: maximum and minimum rates, July 1, 2026 to June 30, 2027</a></li>
              <li><a href="https://www.nj.gov/labor/workerscompensation/assets/PDFs/Forms/2026_schedule.pdf" target="_blank" rel="noopener noreferrer" style={linkStyle}>New Jersey Division of Workers&rsquo; Compensation: 2026 Schedule of Disabilities</a></li>
              <li><a href="https://sbwc.georgia.gov/document/publication/provisionspdf/download" target="_blank" rel="noopener noreferrer" style={linkStyle}>Georgia State Board of Workers&rsquo; Compensation: Summary of Provisions (O.C.G.A. § 34-9-263)</a></li>
              <li><a href="https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-418-361" target="_blank" rel="noopener noreferrer" style={linkStyle}>Michigan Compiled Laws § 418.361</a></li>
              <li><a href="https://law.lis.virginia.gov/vacode/title65.2/chapter5/section65.2-503/" target="_blank" rel="noopener noreferrer" style={linkStyle}>Virginia Code § 65.2-503</a></li>
              <li><a href="https://www.workcomp.virginia.gov/news/notice-of-2026-rates" target="_blank" rel="noopener noreferrer" style={linkStyle}>Virginia Workers&rsquo; Compensation Commission: Notice of 2026 Rates</a></li>
              <li><a href="https://law.justia.com/codes/colorado/title-8/labor-ii-workers-compensation-and-related-provisions/workers-compensation/article-42/section-8-42-107/" target="_blank" rel="noopener noreferrer" style={linkStyle}>C.R.S. § 8-42-107</a> (statute text via Justia)</li>
              <li><a href="https://codwc.box.com/s/9def89oiq7q4z24v2y4axffrgfuehf5g" target="_blank" rel="noopener noreferrer" style={linkStyle}>Colorado Division of Workers&rsquo; Compensation: 2026 Max Benefits Order</a></li>
              <li><a href="https://tdi.texas.gov/wc/employee/impairmentben.html" target="_blank" rel="noopener noreferrer" style={linkStyle}>Texas Department of Insurance: Impairment Income Benefits</a></li>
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
