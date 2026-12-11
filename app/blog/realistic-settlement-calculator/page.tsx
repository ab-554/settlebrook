// ─────────────────────────────────────────────────────────────────────────────
// app/blog/realistic-settlement-calculator/page.tsx
// Blog post #14 — targets "realistic settlement calculator" (about 720
// searches a month per the keyword tool; the homepage ranked near position 52
// for it in Search Console, Nov 11 – Dec 8, 2026). Supporting article for the
// three calculators: it explains what the estimate does and does not account
// for, and links to each tool.
//
// No new legal figures. The formula and the worked example use the site's own
// published method (lib/calculations/painSuffering.ts, /methodology/): the
// example is arithmetic on hypothetical inputs. Statements about fault rules,
// policy limits and damage caps are general and point to the state pages,
// which carry the state-specific rule and its official source. No settlement
// averages, insurer-behaviour claims or outcome statistics appear here, per
// the project's sourcing rule.
//
// Structure follows app/blog/colorado-workers-compensation-rates/page.tsx:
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

const canonicalUrl = '/blog/realistic-settlement-calculator/'
const PUBLISHED_DATE = getBlogPostBySlug(canonicalUrl)!.publishDate
const MODIFIED_DATE = PUBLISHED_DATE

const pageTitle = 'Realistic Settlement Calculator: How Close Is the Estimate?'

const metaDescription =
  'What an online settlement calculator gets right, the five things it cannot see, and how to make your own injury estimate more realistic.'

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
        alt: 'Realistic Settlement Calculator: How Close Is the Estimate? — Settlebrook',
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
    q: 'Is a settlement calculator accurate?',
    a: 'It is accurate about the arithmetic and limited by its inputs. A calculator applies a published formula to the numbers you enter. It cannot check whether those numbers can be proven, who was at fault, how much insurance is available, or what is deducted before money reaches you.',
  },
  {
    q: 'Why is my calculator estimate higher than the offer I received?',
    a: 'An estimate is a gross figure built from your own inputs. An offer reflects the other side’s view of fault, of which bills were necessary, and of the coverage available. The gap between the two is what a negotiation, or a lawyer, argues about. An estimate does not prove an offer is unfair.',
  },
  {
    q: 'What is the most realistic way to estimate a settlement?',
    a: 'Enter only expenses you can document, choose the severity level that matches your medical records, enter your honest share of fault, and compare the result with the at-fault party’s policy limit. Then treat the figure as a starting point for a conversation with a licensed attorney, not as a prediction.',
  },
  {
    q: 'Does the estimate show what I will take home?',
    a: 'No. The estimate is the gross value of the claim. Attorney fees, case costs and any liens from health insurers or medical providers are paid out of a settlement before you receive the remainder.',
  },
  {
    q: 'Are workers’ comp calculators more realistic than injury calculators?',
    a: 'Usually, because workers’ comp benefits are set by statute. Weekly checks are a fixed share of your wage up to a state maximum, and there is no pain and suffering component to estimate. The uncertain parts are the impairment rating and whether a claim settles for a lump sum.',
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
    { '@type': 'ListItem', position: 3, name: 'Realistic Settlement Calculator', item: canonicalUrl },
  ],
}

// ─── Shared inline styles (match the [state] editorial templates) ─────────────

const bodyStyle = { color: 'var(--ink-2)', lineHeight: '1.8', marginBottom: '18px' } as const
const linkStyle = { color: 'var(--primary)' } as const
const ruleStyle = { borderColor: 'var(--line)', margin: '36px 0' } as const
const strongStyle = { color: 'var(--ink)' } as const
const cellStyle = { color: 'var(--ink-2)' } as const

// ─── Worked example rows (hypothetical inputs; arithmetic only) ───────────────

const exampleRows = [
  { step: 'Medical bills to date', amount: '$12,000' },
  { step: 'Future medical care', amount: '$3,000' },
  { step: 'Lost wages', amount: '$5,000' },
  { step: 'Base for the multiplier', amount: '$20,000' },
  { step: 'Pain and suffering at a 2.5 multiplier (moderate injury)', amount: '$50,000' },
  { step: 'Vehicle damage, added but not multiplied', amount: '$4,000' },
  { step: 'Total estimate', amount: '$74,000' },
  { step: 'After a 20% share of fault', amount: '$59,200' },
]

export default function RealisticSettlementCalculatorPost() {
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
              { label: 'Realistic Settlement Calculator', href: canonicalUrl },
            ]} />
            <div className="mt-4 max-w-3xl">
              <h1 className="mt-1">
                Realistic Settlement Calculator: How Close Is the Estimate?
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

            <p style={bodyStyle}>A settlement calculator is realistic about one thing and blind to several others. It is realistic about the arithmetic: give it your bills, lost pay and injury severity, and it applies a known formula the same way every time. It is blind to everything that is not a number you typed in, such as who can prove what, how much insurance exists, and what comes out of a settlement before you are paid.</p>
            <p style={bodyStyle}>So the honest answer to &ldquo;is there a realistic settlement calculator?&rdquo; is that the realism comes from the inputs, not the tool. This page shows exactly what our calculators compute, the five things no online estimate can see, and how to bring your own number closer to reality.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">What a Settlement Calculator Actually Computes</h2>
            <p style={bodyStyle}>Our <Link href="/pain-and-suffering-calculator/" style={linkStyle}>pain and suffering calculator</Link> and <Link href="/car-accident-settlement-calculator/" style={linkStyle}>car accident settlement calculator</Link> use the multiplier method, with the per diem method as an alternative. The full formula is published on our <Link href="/methodology/" style={linkStyle}>methodology page</Link>. In short:</p>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li>Medical bills, future medical care, lost wages and future lost wages are added together.</li>
              <li>That sum is multiplied by a severity factor from 1.5 (minor) to 5.0 (catastrophic) to estimate pain and suffering.</li>
              <li>Property damage is added on top. It is not multiplied, because a repair bill is not a measure of pain.</li>
              <li>The total is reduced by your percentage of fault.</li>
            </ul>
            <p style={bodyStyle}>Here is one example with hypothetical inputs, so you can see every step:</p>
            <div className="overflow-x-auto" style={{ marginBottom: 18 }}>
              <table className="w-full text-sm" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--line)' }}>
                    <th className="text-left py-2 pr-4" style={strongStyle}>Step</th>
                    <th className="text-left py-2" style={strongStyle}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {exampleRows.map((row) => (
                    <tr key={row.step} style={{ borderBottom: '1px solid var(--line)' }}>
                      <th scope="row" className="text-left py-2 pr-4" style={cellStyle}>{row.step}</th>
                      <td className="py-2" style={cellStyle}>{row.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={bodyStyle}>Every figure in that table follows from the inputs. Change the multiplier from 2.5 to 3.5 and pain and suffering moves from $50,000 to $70,000. That sensitivity is the first thing to understand about any estimate: the severity level you choose matters more than any other single input.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">Five Things No Online Calculator Can See</h2>

            <h3 className="heading-display h3-editorial">1. Who was at fault, and your state&rsquo;s rule</h3>
            <p style={bodyStyle}>The calculator takes your fault percentage as given. In a real claim that percentage is disputed, and the rule for what it does to your recovery depends on the state. Most states reduce your recovery by your share of fault. Many bar recovery entirely once your share reaches 50 or 51 percent, and a few, including <Link href="/pain-and-suffering-calculator/north-carolina/" style={linkStyle}>North Carolina</Link>, bar recovery if you were at fault at all. Our state pages show the rule that applies where your accident happened.</p>

            <h3 className="heading-display h3-editorial">2. How much insurance is available</h3>
            <p style={bodyStyle}>A claim can be worth more on paper than there is coverage to pay it. If the at-fault driver carries a low liability limit, that limit is often the practical ceiling unless the driver has assets or you carry underinsured motorist coverage. The car accident calculator lets you enter a policy limit and warns you when the estimate is above it. Our guide to <Link href="/blog/settlement-exceeds-policy-limits/" style={linkStyle}>claims that exceed policy limits</Link> covers what happens next.</p>

            <h3 className="heading-display h3-editorial">3. What can be proven</h3>
            <p style={bodyStyle}>The formula treats every dollar you enter as established. A real claim is built on records: bills, treatment notes, pay stubs, a doctor&rsquo;s opinion on future care. An expense you cannot document, or treatment the other side argues was unrelated to the accident, may not count the way the calculator assumed.</p>

            <h3 className="heading-display h3-editorial">4. What is deducted before you are paid</h3>
            <p style={bodyStyle}>An estimate is a gross figure. If you hire a lawyer on a contingency fee, the fee and case costs come out of the settlement. Health insurers and some medical providers may also have a right to be repaid from it. What you take home is the settlement minus those amounts, and no calculator knows your fee agreement or your liens.</p>

            <h3 className="heading-display h3-editorial">5. Legal limits on certain damages</h3>
            <p style={bodyStyle}>Some states cap non-economic damages in particular kinds of cases, such as medical malpractice. Where a cap applies to a claim type we cover, the state page says so and links to the statute.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">How to Make Your Estimate More Realistic</h2>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li><strong style={strongStyle}>Enter only what you can document.</strong> Use the billed amounts and the pay you actually lost. Leave out guesses.</li>
              <li><strong style={strongStyle}>Pick the severity level your records support.</strong> A sprain that resolved in six weeks is not a 4.0. If you are unsure, run the estimate at two levels and treat the lower one as your working figure.</li>
              <li><strong style={strongStyle}>Enter your honest share of fault.</strong> Leaving it at zero when fault is shared produces a number nobody will offer.</li>
              <li><strong style={strongStyle}>Check the policy limit.</strong> If you know the at-fault driver&rsquo;s limit, enter it in the car accident calculator.</li>
              <li><strong style={strongStyle}>Run both methods.</strong> If the multiplier and per diem results are far apart, look again at the daily rate and the number of recovery days you entered.</li>
              <li><strong style={strongStyle}>Use your state&rsquo;s page.</strong> The <Link href="/car-accident-settlement-calculator/" style={linkStyle}>state calculators</Link> show the local fault rule and the filing deadline.</li>
            </ul>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">Workers&rsquo; Comp Estimates Work Differently</h2>
            <p style={bodyStyle}>A workers&rsquo; comp estimate is usually closer to reality than a personal injury estimate, because the benefits are set by statute. There is no pain and suffering to estimate. Weekly checks are a fixed share of your average weekly wage up to a state maximum, and permanent disability follows a schedule or a rating formula.</p>
            <p style={bodyStyle}>Our <Link href="/workers-comp-settlement-calculator/" style={linkStyle}>workers&rsquo; comp settlement calculator</Link> applies each state&rsquo;s rate and cap. The parts it cannot know are your final impairment rating and whether your claim will be settled for a lump sum, which is a negotiation. For the statutory side, see the <Link href="/workers-comp-maximum-weekly-benefits-by-state/" style={linkStyle}>maximum weekly benefit for every state</Link>.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">When a Calculator Is the Wrong Tool</h2>
            <p style={bodyStyle}>An online estimate is a reasonable first look at a straightforward claim: clear fault, an injury that has healed or stabilized, and bills you can add up. It is the wrong tool when the injury is permanent or still being treated, when fault is seriously disputed, when more than one party may be responsible, or when a deadline is close. In those situations the number that matters depends on facts and law a form cannot capture, and a licensed attorney in your state is the right next step.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">Frequently Asked Questions</h2>
            {faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="heading-display h3-editorial">{faq.q}</h3>
                <p style={bodyStyle}>{faq.a}</p>
              </div>
            ))}

            <hr style={ruleStyle} />

            <p style={{ ...bodyStyle, fontSize: '15px' }}><em>This article is for general information only and is not legal, medical, or financial advice. Settlebrook is not a law firm and cannot evaluate your claim. An estimate from any calculator is not a prediction of what you will receive. Talk to a licensed attorney in your state before making decisions about a real claim.</em></p>

            <h2 className="heading-display h2-editorial">How This Page Was Written</h2>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li>The formula and the severity multipliers are the ones our calculators use, published on the <Link href="/methodology/" style={linkStyle}>methodology page</Link>.</li>
              <li>The worked example uses hypothetical inputs. It is arithmetic, not data from real claims.</li>
              <li>State fault rules, filing deadlines and damage caps are on each state page with a link to the statute. See also <Link href="/blog/injury-claim-calculator/" style={linkStyle}>how an injury claim is valued</Link>.</li>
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
