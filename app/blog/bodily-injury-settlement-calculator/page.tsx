// ─────────────────────────────────────────────────────────────────────────────
// app/blog/bodily-injury-settlement-calculator/page.tsx
// Blog post #15 — targets "bodily injury settlement calculator" (about 720
// searches a month per the keyword tool; the homepage ranked near position 32
// for it in Search Console, Nov 11 – Dec 8, 2026). Supporting article for the
// car accident and pain and suffering calculators.
//
// No new legal figures. Insurance terms (bodily injury liability, per-person
// and per-accident limits, PIP, underinsured motorist coverage) are explained
// in general terms; the policy limits in the examples are hypothetical and
// labelled as such, and no state minimum is quoted. No-fault rules are linked
// to the four no-fault state pages rather than restated. The worked example
// is arithmetic on the site's published method (/methodology/). No settlement
// averages or insurer-behaviour claims, per the project's sourcing rule.
//
// Structure follows app/blog/realistic-settlement-calculator/page.tsx.
// ─────────────────────────────────────────────────────────────────────────────

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import BreadcrumbNav from '@/components/seo/BreadcrumbNav'
import EditorialLayout from '@/components/ui/EditorialLayout'
import CiteThisPage from '@/components/ui/CiteThisPage'
import BlogRail from '@/components/ui/BlogRail'
import { getBlogPostBySlug, isPostPublished, getPostDisplayDate } from '@/lib/data/blogPosts'

const canonicalUrl = '/blog/bodily-injury-settlement-calculator/'
const PUBLISHED_DATE = getBlogPostBySlug(canonicalUrl)!.publishDate
const MODIFIED_DATE = PUBLISHED_DATE

const pageTitle = 'Bodily Injury Settlement Calculator: What a BI Claim Covers'

const metaDescription =
  'How a bodily injury claim is valued, what the at-fault driver’s BI coverage pays for, and how policy limits cap the number a calculator gives you.'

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
        alt: 'Bodily Injury Settlement Calculator: What a BI Claim Covers — Settlebrook',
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
    q: 'What is a bodily injury claim?',
    a: 'It is a claim for physical injury made against the person who caused an accident, usually paid by that person’s bodily injury liability insurance. It covers the injured person’s medical costs, lost income and pain and suffering. It is separate from the property damage claim for the vehicle.',
  },
  {
    q: 'How is a bodily injury settlement calculated?',
    a: 'Medical bills, future medical care and lost wages are added together. Pain and suffering is then estimated, most often by multiplying that total by a factor tied to the severity of the injury. The result is reduced by the injured person’s share of fault and, in practice, limited by the at-fault driver’s policy limit.',
  },
  {
    q: 'Can a bodily injury settlement be more than the policy limit?',
    a: 'The insurer’s obligation stops at the limit its policyholder bought. Recovering more usually depends on the at-fault person’s own assets, another liable party, or your own underinsured motorist coverage. A calculator estimate above the limit is not money the insurer has to pay.',
  },
  {
    q: 'Does bodily injury coverage pay for my own injuries if I caused the accident?',
    a: 'No. Bodily injury liability pays people you injure. Your own injuries are covered by other parts of a policy, such as medical payments coverage or personal injury protection, or by your health insurance.',
  },
  {
    q: 'Is a bodily injury claim the same as a personal injury claim?',
    a: 'They overlap. Personal injury is the broad legal category for injury claims of all kinds. Bodily injury is the insurance term for physical injury to a person, and it is the wording used in auto liability policies.',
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
    { '@type': 'ListItem', position: 3, name: 'Bodily Injury Settlement Calculator', item: canonicalUrl },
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
  { step: 'Medical bills, future care and lost wages', amount: '$20,000' },
  { step: 'Pain and suffering at a 2.5 multiplier (moderate injury)', amount: '$50,000' },
  { step: 'Bodily injury estimate', amount: '$70,000' },
  { step: 'At-fault driver’s per-person limit (hypothetical)', amount: '$50,000' },
  { step: 'Amount above the limit', amount: '$20,000' },
]

export default function BodilyInjurySettlementCalculatorPost() {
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
              { label: 'Bodily Injury Settlement Calculator', href: canonicalUrl },
            ]} />
            <div className="mt-4 max-w-3xl">
              <h1 className="mt-1">
                Bodily Injury Settlement Calculator: What a BI Claim Covers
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

            <p style={bodyStyle}>A bodily injury claim is the claim you make against the person who hurt you, and in a car accident it is usually paid by that driver&rsquo;s bodily injury (BI) liability insurance. To estimate one, use our <Link href="/car-accident-settlement-calculator/" style={linkStyle}>car accident settlement calculator</Link>: it adds your medical costs and lost wages, estimates pain and suffering, applies your share of fault, and checks the result against the other driver&rsquo;s policy limit.</p>
            <p style={bodyStyle}>That last step is what makes a bodily injury estimate different from a general injury estimate. The value of the claim and the amount of insurance available are two separate numbers, and the smaller one usually decides what is paid. This page explains what a BI claim covers, how the estimate is built, and where the policy limit fits.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">What Bodily Injury Coverage Pays For</h2>
            <p style={bodyStyle}>Bodily injury liability is the part of an auto policy that pays people the policyholder injures. If another driver caused your accident, your claim is made against their BI coverage. It can include:</p>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li><strong style={strongStyle}>Medical expenses</strong>, both the bills so far and the care you are expected to need.</li>
              <li><strong style={strongStyle}>Lost income</strong>, including future earnings if the injury limits your work.</li>
              <li><strong style={strongStyle}>Pain and suffering</strong>, the non-economic part of the claim.</li>
            </ul>
            <p style={bodyStyle}>Three things are outside it. Damage to your vehicle is a separate property damage claim. Your own injuries in an accident you caused are not covered by your BI coverage, which only pays others. And in no-fault states, your own policy pays your first medical bills and lost wages through personal injury protection before any claim against the other driver.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">How a Bodily Injury Estimate Is Built</h2>
            <p style={bodyStyle}>Our calculators use the multiplier method, published in full on the <Link href="/methodology/" style={linkStyle}>methodology page</Link>:</p>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li>Add medical bills, future medical care, lost wages and future lost wages.</li>
              <li>Multiply that sum by a severity factor from 1.5 (minor) to 5.0 (catastrophic) to estimate pain and suffering.</li>
              <li>Add the two together, then reduce the total by your percentage of fault.</li>
            </ul>
            <p style={bodyStyle}>Vehicle damage is left out here on purpose. It belongs to the property damage claim, and it is never multiplied. If you want pain and suffering on its own, the <Link href="/pain-and-suffering-calculator/" style={linkStyle}>pain and suffering calculator</Link> shows that figure by both the multiplier and per diem methods.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">Where the Policy Limit Comes In</h2>
            <p style={bodyStyle}>Every BI policy has a limit, usually written as two numbers such as 50/100. The first is the most the insurer will pay for one injured person. The second is the most it will pay for everyone injured in one accident. Each state sets its own minimum limits.</p>
            <p style={bodyStyle}>Here is how the limit interacts with an estimate. The inputs and the limit are hypothetical:</p>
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
            <p style={bodyStyle}>The claim is estimated at $70,000, but the insurer&rsquo;s obligation ends at $50,000. The remaining $20,000 has to come from somewhere else, and there are only a few places it can:</p>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li><strong style={strongStyle}>Your own underinsured motorist coverage</strong>, if you bought it. It exists for this gap.</li>
              <li><strong style={strongStyle}>Another liable party</strong>, such as an employer if the driver was working, each with its own coverage.</li>
              <li><strong style={strongStyle}>The at-fault driver personally</strong>, which depends on whether they have assets worth pursuing.</li>
            </ul>
            <p style={bodyStyle}>Enter the other driver&rsquo;s limit in the car accident calculator and it will tell you when your estimate is above it. Our guide to <Link href="/blog/settlement-exceeds-policy-limits/" style={linkStyle}>claims that exceed policy limits</Link> goes through each of those routes.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">Fault and No-Fault States</h2>
            <p style={bodyStyle}>A bodily injury claim depends on the other driver being at fault, so your own share of fault matters twice. It reduces the amount in most states, and past a certain point it can bar the claim. The rule for your state is on its page under <Link href="/car-accident-settlement-calculator/" style={linkStyle}>car accident calculators by state</Link>.</p>
            <p style={bodyStyle}>No-fault states add a second gate. Your own personal injury protection pays first, and your right to claim pain and suffering from the other driver is restricted, either by an injury threshold or by the coverage option you chose when you bought your policy. We cover four no-fault states, each with its own rule: <Link href="/car-accident-settlement-calculator/florida/" style={linkStyle}>Florida</Link>, <Link href="/car-accident-settlement-calculator/new-york/" style={linkStyle}>New York</Link>, <Link href="/car-accident-settlement-calculator/michigan/" style={linkStyle}>Michigan</Link> and <Link href="/car-accident-settlement-calculator/pennsylvania/" style={linkStyle}>Pennsylvania</Link>.</p>

            <hr style={ruleStyle} />

            <h2 className="heading-display h2-editorial">Using the Calculator for a BI Claim</h2>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li><strong style={strongStyle}>Leave vehicle damage at zero</strong> if you only want the bodily injury figure.</li>
              <li><strong style={strongStyle}>Enter documented amounts.</strong> Use billed medical costs and the pay you actually lost.</li>
              <li><strong style={strongStyle}>Choose the severity your records support</strong>, and run it one level lower to see the spread.</li>
              <li><strong style={strongStyle}>Enter your share of fault</strong> and the other driver&rsquo;s per-person limit if you know it.</li>
              <li><strong style={strongStyle}>Read the result as a gross figure.</strong> Fees, costs and any liens come out before you are paid. See <Link href="/blog/realistic-settlement-calculator/" style={linkStyle}>how realistic a settlement estimate is</Link>.</li>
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

            <p style={{ ...bodyStyle, fontSize: '15px' }}><em>This article is for general information only and is not legal, medical, or financial advice. Settlebrook is not a law firm and cannot evaluate your claim. Insurance policies and state rules differ; read your own policy and talk to a licensed attorney in your state before making decisions about a real claim.</em></p>

            <h2 className="heading-display h2-editorial">How This Page Was Written</h2>
            <ul style={{ ...bodyStyle, paddingLeft: 24, listStyleType: 'disc' }}>
              <li>The formula and severity multipliers are the ones our calculators use, published on the <Link href="/methodology/" style={linkStyle}>methodology page</Link>.</li>
              <li>The example uses hypothetical inputs and a hypothetical policy limit. It is arithmetic, not data from real claims, and it is not any state&rsquo;s minimum.</li>
              <li>Fault rules and no-fault thresholds are on each state page with a link to the statute.</li>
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
