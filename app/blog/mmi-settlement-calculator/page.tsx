// ─────────────────────────────────────────────────────────────────────────────
// app/blog/mmi-settlement-calculator/page.tsx
// Blog post #17 — targets "mmi settlement calculator" (about 260 searches a
// month per the keyword tool; one click at position ~16 in the Nov 11 – Dec 8
// Search Console window with no dedicated page). Supporting article for the
// workers' comp calculator.
//
// No new legal figures. Every state rule here is already published, with its
// statute, on that state's page or in an existing post: Texas IIBs (TDI and
// Tex. Labor Code § 408.121/.126, impairment rating post), Colorado (2026 Max
// Benefits Order, Colorado page), TTD end rules for Illinois, Ohio, Arizona,
// Florida, Minnesota and New Jersey (state pages, weekly benefit post). The
// state table links to those pages instead of restating citations. Worked
// examples are arithmetic on hypothetical inputs. No settlement averages.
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

const canonicalUrl = '/blog/mmi-settlement-calculator/'
const PUBLISHED_DATE = getBlogPostBySlug(canonicalUrl)!.publishDate
const MODIFIED_DATE = PUBLISHED_DATE

const pageTitle = "MMI Settlement Calculator: What Workers' Comp Pays After MMI"

const metaDescription =
  "What changes at maximum medical improvement: when weekly checks stop, how the impairment rating becomes dollars, and Texas and Colorado worked examples."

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
        alt: "MMI Settlement Calculator: What Workers' Comp Pays After MMI — Settlebrook",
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
    q: "What does MMI mean in workers' comp?",
    a: "Maximum medical improvement is the point where a doctor finds your condition is not expected to improve with further treatment. It does not mean you are fully healed. It is the point where temporary benefits end or change and a permanent impairment rating is assigned.",
  },
  {
    q: "How is a settlement calculated after MMI?",
    a: "The permanent benefit comes from three numbers: your impairment rating, the weeks your state assigns to that rating, and the weekly rate. In Texas, for example, a 15% rating is 45 weeks at 70% of your average weekly wage, up to the state maximum. A negotiated settlement can also cover disputed issues and future medical care.",
  },
  {
    q: "Do workers' comp checks stop at MMI?",
    a: "Temporary total disability generally ends at MMI in states that tie it to recovery, such as Colorado, Illinois and Ohio. If you have a permanent impairment, permanent disability benefits follow. Some states also set a week limit that can end temporary benefits earlier.",
  },
  {
    q: "Can I settle my workers' comp case before MMI?",
    a: "Rules differ by state, and most settlements wait for MMI because the impairment rating and future medical needs are not known before then. Settling earlier means agreeing a figure without those numbers. Ask a licensed attorney in your state before doing so.",
  },
  {
    q: "Can I dispute an MMI date or impairment rating?",
    a: "Yes. Every state has a process for challenging the doctor's finding, usually through another medical examination, and each has its own deadline. Check with your state's workers' compensation agency promptly, because the deadlines are short in some states.",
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
    { '@type': 'ListItem', position: 3, name: "MMI Settlement Calculator", item: canonicalUrl },
  ],
}

// ─── Shared inline styles (match the [state] editorial templates) ─────────────

const bodyStyle = { color: 'var(--ink-2)', lineHeight: '1.8', marginBottom: '18px' } as const
const linkStyle = { color: 'var(--primary)' } as const
const ruleStyle = { borderColor: 'var(--line)', margin: '36px 0' } as const
const strongStyle = { color: 'var(--ink)' } as const
const cellStyle = { color: 'var(--ink-2)' } as const

export default function MmiSettlementCalculatorPost() {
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
              { label: "MMI Settlement Calculator", href: canonicalUrl },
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

            <p style={bodyStyle}>Maximum medical improvement (MMI) is the point where your condition has stopped improving. In a workers&rsquo; comp claim it is the hinge of the whole case: temporary wage checks end or change, a doctor assigns a permanent impairment rating, and for the first time the permanent part of the claim can be put into numbers.</p>
            <p style={bodyStyle}>That is why people search for an MMI settlement calculator. Before MMI there is nothing final to calculate. After it, the rating, your wage and your state&rsquo;s formula produce a figure. Our <Link href="/workers-comp-settlement-calculator/" style={linkStyle}>workers&rsquo; comp settlement calculator</Link> runs that formula for the states we cover. This page explains what changes at MMI and shows the arithmetic.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">What MMI Means, and What It Does Not</h2>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li>MMI means further treatment is not expected to improve the condition. It does not mean you are healed or free of pain.</li>
              <li>MMI is a medical finding made by a doctor, and it can be disputed.</li>
              <li>Reaching MMI does not close the claim. In most states it starts the permanent disability phase.</li>
            </ul>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">What Happens to Weekly Checks at MMI</h2>
            <p style={bodyStyle}>Temporary total disability (TTD) is tied to recovery, so MMI is one of the events that ends it. How that works depends on whether your state also sets a week limit:</p>
            <div className="overflow-x-auto" style={{ marginBottom: 18 }}>
              <table className="w-full text-sm" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th className="text-left py-2 pr-4" style={strongStyle}>State</th>
                    <th className="text-left py-2 pr-4" style={strongStyle}>When temporary total disability ends</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Colorado</th>
                    <td className="py-2 pr-4" style={cellStyle}>At MMI, return to regular or modified work, or a written release to regular work. No week limit.</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Illinois</th>
                    <td className="py-2 pr-4" style={cellStyle}>At return to work or MMI. No week limit.</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Ohio</th>
                    <td className="py-2 pr-4" style={cellStyle}>At MMI. No week limit, with a medical exam required after 200 weeks of continuous total disability.</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Arizona</th>
                    <td className="py-2 pr-4" style={cellStyle}>When the doctor finds you &ldquo;medically stationary&rdquo;, Arizona&rsquo;s term for MMI. No week limit.</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Florida</th>
                    <td className="py-2 pr-4" style={cellStyle}>After 104 weeks at the latest, whether or not you have recovered.</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>Minnesota</th>
                    <td className="py-2 pr-4" style={cellStyle}>Once 130 weeks of TTD have been paid, apart from weeks in an approved retraining plan.</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>New Jersey</th>
                    <td className="py-2 pr-4" style={cellStyle}>After 400 weeks at the latest.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={bodyStyle}>Each state&rsquo;s page gives the statute for its rule: <Link href="/workers-comp-settlement-calculator/colorado/" style={linkStyle}>Colorado</Link>, <Link href="/workers-comp-settlement-calculator/illinois/" style={linkStyle}>Illinois</Link>, <Link href="/workers-comp-settlement-calculator/ohio/" style={linkStyle}>Ohio</Link>, <Link href="/workers-comp-settlement-calculator/arizona/" style={linkStyle}>Arizona</Link>, <Link href="/workers-comp-settlement-calculator/florida/" style={linkStyle}>Florida</Link>, <Link href="/workers-comp-settlement-calculator/minnesota/" style={linkStyle}>Minnesota</Link> and <Link href="/workers-comp-settlement-calculator/new-jersey/" style={linkStyle}>New Jersey</Link>.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">How the Permanent Benefit Is Calculated After MMI</h2>
            <p style={bodyStyle}>Once a rating exists, three numbers decide the permanent benefit: the rating, the weeks your state assigns to it, and the weekly rate. States combine them differently. Two verified examples show the range.</p>
            <h3 className="heading-display h3-editorial">Texas: three weeks per percentage point</h3>
            <p style={bodyStyle}>In Texas, impairment income benefits begin the day after you reach MMI. You receive three weeks of benefits for each percentage point of impairment, paid at 70% of your average weekly wage, up to a maximum of $920 a week and a minimum of $197 for injuries from October 1, 2026 through September 30, 2027 (<a href="https://tdi.texas.gov/wc/employee/impairmentben.html" target="_blank" rel="noopener noreferrer" style={linkStyle}>Texas Department of Insurance, Impairment Income Benefits</a>; <a href="https://tdi.texas.gov/wc/employee/maxminbens.html" target="_blank" rel="noopener noreferrer" style={linkStyle}>maximum and minimum benefits</a>).</p>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li>Hypothetical: a 15% rating and an average weekly wage of $1,000.</li>
              <li>Weeks: 15 × 3 = 45 weeks.</li>
              <li>Rate: 70% × $1,000 = $700.00 a week, below the $920 maximum.</li>
              <li>Total: 45 × $700.00 = <strong style={{ color: 'var(--amber)' }}>$31,500.00</strong>.</li>
            </ul>
            <h3 className="heading-display h3-editorial">Colorado: a flat rate for scheduled injuries</h3>
            <p style={bodyStyle}>In Colorado, permanent partial disability is paid starting on the date of MMI. For an injury on the statutory schedule, such as a hand or a foot, the weeks for that body part are multiplied by your rating and paid at a flat $459.45 a week for the July 1, 2026 through June 30, 2027 benefit year, whatever you earned (<a href="https://codwc.box.com/s/9def89oiq7q4z24v2y4axffrgfuehf5g" target="_blank" rel="noopener noreferrer" style={linkStyle}>DOWC 2026 Max Benefits Order</a>).</p>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li>Hypothetical: a 20% impairment of a hand, which is 104 scheduled weeks.</li>
              <li>Weeks: 104 × 20% = 20.8 weeks.</li>
              <li>Total: 20.8 × $459.45 = <strong style={{ color: 'var(--amber)' }}>$9,556.56</strong>.</li>
            </ul>
            <p style={bodyStyle}>Other states use a body-part schedule with a wage-based rate, or a lump-sum table. Our <Link href="/blog/workers-comp-settlement-chart/" style={linkStyle}>settlement chart by body part</Link> compares seven of them, and <Link href="/blog/impairment-rating-payout-calculator/" style={linkStyle}>the impairment rating payout guide</Link> goes through the Texas chart in full.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">Why a Settlement Usually Waits for MMI</h2>
            <p style={bodyStyle}>A lump-sum settlement is a negotiation over what the claim is worth, and before MMI the largest inputs are unknown. There is no final rating, the cost of future medical care is unclear, and nobody knows how long temporary checks would otherwise run. After MMI those numbers exist, and each side can calculate the statutory benefits and argue about the rest.</p>
            <p style={bodyStyle}>What a calculator gives you at that point is the statutory value of the permanent benefit. A settlement can differ from it because it may also resolve disputed issues, such as the rating itself or future medical care, for a single figure. There is no reliable published average for those amounts, so we do not quote one.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">What to Do When You Reach MMI</h2>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li><strong style={strongStyle}>Get the report.</strong> Ask for the doctor&rsquo;s MMI report and the impairment rating in writing.</li>
              <li><strong style={strongStyle}>Check the rating.</strong> The percentage drives everything after it. Every state has a process for disputing a rating, with its own deadline.</li>
              <li><strong style={strongStyle}>Run the numbers.</strong> Enter your wage and rating in the <Link href="/workers-comp-settlement-calculator/" style={linkStyle}>calculator</Link> for your state so you know the statutory figure before you discuss a settlement.</li>
              <li><strong style={strongStyle}>Ask about future medical care.</strong> Whether treatment stays open after a settlement is often the most valuable term in it.</li>
              <li><strong style={strongStyle}>Talk to a licensed attorney in your state</strong> before you sign anything that closes the claim.</li>
            </ul>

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
              <li><a href="https://codwc.box.com/s/9def89oiq7q4z24v2y4axffrgfuehf5g" target="_blank" rel="noopener noreferrer" style={linkStyle}>Colorado Division of Workers&rsquo; Compensation: 2026 Max Benefits Order</a></li>
              <li><a href="https://law.justia.com/codes/colorado/title-8/labor-ii-workers-compensation-and-related-provisions/workers-compensation/article-42/section-8-42-107/" target="_blank" rel="noopener noreferrer" style={linkStyle}>C.R.S. § 8-42-107</a> (statute text via Justia)</li>
              <li>State rules on when temporary disability ends are cited on each state page linked in the table above.</li>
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
