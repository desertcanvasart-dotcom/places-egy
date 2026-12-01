import { Link } from "wouter";
import { GuideLayout } from "@/components/guides/GuideLayout";
import {
  HighlightNumber,
  StatCallout,
  KeyInsight,
  PullQuote,
  ComparisonPanel,
} from "@/components/guides/GuideElements";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { faqSchema } from "@/lib/schema";
import { findGuide } from "@/lib/guides";

// Guide 6 (1 Dec 2026): owns the broker / brokerage informational searches
// ("real estate broker egypt", "real estate brokerage companies in egypt",
// "best real estate brokers in egypt", "who pays the broker"). Each section
// opens with a direct answer so search and AI tools can quote it.
const guide = findGuide("how-to-choose-office-broker-egypt")!;

const WORD_COUNT = 1900;

export const BROKER_FAQ_EN = [
  {
    question: "Do I have to pay a real estate broker to rent an office in Egypt?",
    answer:
      "Usually not. In Egyptian office leasing the landlord typically pays the broker's fee. With PLACES, tenant representation is free for the company renting: the landlord pays our fee once the lease is signed.",
  },
  {
    question: "How much commission does a real estate broker charge in Egypt?",
    answer:
      "Commissions on sales typically run 1.5% to 2.5% of the transaction value. On primary (developer) sales the developer usually pays it, on resale the seller usually pays it, and on leases the landlord usually pays the leasing fee. Always agree who pays in writing before you start.",
  },
  {
    question: "What is the difference between a broker and a real estate advisor?",
    answer:
      "A broker focuses on closing a transaction. An advisor also gives market analysis, compares options across the whole market and stays with you through negotiation and due diligence. A good office broker in Cairo does both.",
  },
  {
    question: "Should I use a specialist office broker or a general real estate company?",
    answer:
      "For an office, a specialist. Most Egyptian real estate companies are built around residential sales. An office specialist knows building specifications, service charges, lease terms and which developers have office stock in each business district.",
  },
  {
    question: "Can I deal directly with the landlord or developer instead?",
    answer:
      "Yes, but the landlord's or developer's sales team works for them, not for you. You lose market-wide comparison and negotiation leverage. Since the tenant usually pays nothing for its own broker, going direct rarely saves money.",
  },
];

export default function HowToChooseOfficeBrokerEgyptGuide() {
  return (
    <GuideLayout guide={guide} wordCount={WORD_COUNT}>
      <SchemaMarkup schema={faqSchema(BROKER_FAQ_EN)} />

      <p className="lead">
        An office real estate broker in Egypt finds, compares and negotiates
        office space for a company, then sees the deal through to signature.
        In office leasing the landlord usually pays the broker's fee, so a
        company that hires its own broker typically pays nothing for the
        service. The real decision is choosing a broker who works for you,
        knows offices, and covers the whole market.
      </p>

      <p>
        This guide explains what an office broker does, who pays the
        commission in Egypt, the questions to ask before you hire one, and
        the red flags that tell you to walk away. It's written by PLACES, a
        commercial real estate brokerage in Cairo that works only on
        administrative offices.
      </p>

      <StatCallout
        value="EGP 0"
        label="What a company usually pays its own broker to rent an office in Cairo"
        caption="In office leasing the landlord typically pays the broker's fee. On primary purchases the developer usually pays it, and on resale the seller does."
      />

      <h2 id="what-does-a-broker-do">What does an office real estate broker do?</h2>

      <p>
        A good office broker runs the whole search for you, from the brief
        to the keys:
      </p>

      <ul>
        <li>
          <strong>Turns your needs into a brief.</strong> Headcount today and
          in three years, size in m², districts, budget and move-in date. Our{" "}
          <Link href="/guides/office-size-guide">office size guide</Link>{" "}
          shows how the m² figure is worked out.
        </li>
        <li>
          <strong>Searches the whole market,</strong> not just its own
          listings: developers, landlords, off-market and soon-to-be-vacant
          units.
        </li>
        <li>
          <strong>Shortlists and arranges viewings,</strong> with prices,
          service charges and fit-out condition side by side.
        </li>
        <li>
          <strong>Negotiates</strong> rent, rent-free months, annual
          increases, service-charge caps and the landlord's fit-out
          contribution.
        </li>
        <li>
          <strong>Checks the paperwork</strong> before you sign: ownership,
          the building's administrative licence and the lease terms.
        </li>
      </ul>

      <h2 id="broker-agent-advisor">Broker, agent or advisor, what's the difference in Egypt?</h2>

      <p>
        In Egypt the words are used loosely. What matters is{" "}
        <strong>who the person works for</strong>. A landlord's agent is paid
        to fill the landlord's building on the landlord's terms. Your own
        broker, often called a tenant representative, compares the whole
        market and negotiates against the landlord on your behalf.
      </p>

      <ComparisonPanel
        left={{
          label: "The landlord's broker",
          points: [
            "Shows the buildings it was hired to fill",
            "Aims for the highest rent and longest commitment",
            "Paid by the landlord to close quickly",
            "Little reason to point out a building's weak spots",
          ],
        }}
        right={{
          label: "Your own broker (tenant representative)",
          tone: "accent",
          points: [
            "Compares buildings across the whole market",
            "Aims for the lowest total cost and safest terms for you",
            "Usually still paid by the landlord, so free for you",
            "Tells you what's wrong with a building before you sign",
          ],
        }}
      />

      <p>
        PLACES works on the tenant's side. See how it works on our{" "}
        <Link href="/services/tenant-representation">tenant representation</Link>{" "}
        page.
      </p>

      <h2 id="who-pays-the-broker">Who pays the real estate broker in Egypt?</h2>

      <p>
        The short answer is that the side selling or leasing the space
        usually pays. In practice:
      </p>

      <ul>
        <li>
          <strong>Office leases.</strong> The landlord typically pays the
          leasing fee. The company renting usually pays its broker nothing.
        </li>
        <li>
          <strong>Buying from a developer (primary).</strong> The developer
          typically pays the broker's commission, so the buyer doesn't pay
          extra.
        </li>
        <li>
          <strong>Resale.</strong> The seller usually pays, sometimes split
          between the seller's and the buyer's broker.
        </li>
      </ul>

      <p>
        On sales, commissions in Egypt typically run{" "}
        <HighlightNumber>1.5% to 2.5%</HighlightNumber> of the transaction
        value. Some advisers also charge a separate retainer for investment
        advice; that should be agreed up front, not added later.
      </p>

      <KeyInsight label="Get it in writing">
        Before a broker starts, agree in writing who pays the fee, how much,
        and when it's due. A broker who won't put that on paper is the first
        red flag.
      </KeyInsight>

      <h2 id="questions-to-ask">8 questions to ask before you hire an office broker</h2>

      <ol>
        <li>
          <strong>How long have you worked on offices specifically?</strong>{" "}
          Residential experience doesn't transfer to service charges, floor
          plates and commercial lease terms.
        </li>
        <li>
          <strong>Who pays you on this deal, and how much?</strong> You want
          a clear, written answer.
        </li>
        <li>
          <strong>Do you represent the landlord on any building you'll show
          me?</strong> If yes, how do you handle the conflict?
        </li>
        <li>
          <strong>Will you show me the whole market or only your listings?</strong>
        </li>
        <li>
          <strong>Which developers do you work with directly?</strong> Direct
          relationships mean earlier access and better negotiation.
        </li>
        <li>
          <strong>What have you closed recently in my target district?</strong>{" "}
          Ask for comparable deals, not just a list of buildings.
        </li>
        <li>
          <strong>How will you negotiate my lease?</strong> A good broker
          names the levers: rent-free months, annual increases, service-charge
          caps, fit-out contribution and a break clause.
        </li>
        <li>
          <strong>What happens after I sign?</strong> Fit-out coordination,
          lease registration and renewal reminders show a broker plans to
          stay.
        </li>
      </ol>

      <h2 id="red-flags">Red flags when choosing a broker</h2>

      <ul>
        <li>Asks the tenant for an upfront fee before showing anything.</li>
        <li>Won't say who pays them, or how much.</li>
        <li>Only shows buildings from one developer or landlord.</li>
        <li>Pushes you to sign quickly "before the unit goes."</li>
        <li>Can't show what similar offices rented for nearby.</li>
        <li>
          Works alone with no registered company, office address or track
          record you can check.
        </li>
      </ul>

      <PullQuote attribution="PLACES advisory team">
        The cheapest broker is rarely the one with the lowest fee. It's the
        one whose negotiation takes 15–30% off the total cost of your lease.
      </PullQuote>

      <h2 id="specialist-or-general">Specialist office broker or general real estate company?</h2>

      <p>
        Most of Egypt's large real estate companies grew up selling homes in
        compounds. Offices are a different product: buyers and tenants
        compare price per m², service charges, parking ratios, generator
        cover, fit-out condition and lease terms. A specialist office broker
        also knows which{" "}
        <Link href="/developers">developers</Link> have office stock in each
        business district and what similar units really{" "}
        <Link href="/guides/office-rental-prices-cairo-2026">rent for in 2026</Link>.
      </p>

      <p>
        If your company is choosing between{" "}
        <Link href="/admin/business-park">business parks</Link>,{" "}
        <Link href="/admin/business-building">business buildings</Link> and{" "}
        <Link href="/admin/mixed-use">mixed-use projects</Link>, a specialist
        will tell you which one fits your team, not just which one has a unit
        free.
      </p>

      <h2 id="how-places-works">How PLACES works as an office broker</h2>

      <ol>
        <li>
          <strong>Brief.</strong> A short call to agree size, districts,
          budget and timing.
        </li>
        <li>
          <strong>Market search.</strong> Every suitable office across New
          Cairo, Sheikh Zayed, 6th October, Downtown, Sheraton and Maadi, not
          only{" "}
          <Link href="/listings">our listings</Link>.
        </li>
        <li>
          <strong>Shortlist and viewings,</strong> with costs compared side
          by side.
        </li>
        <li>
          <strong>Negotiation and lease review</strong> on your side of the
          table.
        </li>
        <li>
          <strong>Handover support:</strong> registration, fit-out and
          move-in.
        </li>
      </ol>

      <p>
        For leases it's free for your company: the landlord pays our fee once
        the lease is signed. Read more about{" "}
        <Link href="/why-places">PLACES as a brokerage</Link>.
      </p>

      <h2 id="faq">Frequently asked questions</h2>

      {BROKER_FAQ_EN.map((f) => (
        <div key={f.question}>
          <h3>{f.question}</h3>
          <p>{f.answer}</p>
        </div>
      ))}

      <h2 id="next-steps">Next steps</h2>

      <ol>
        <li>
          Read{" "}
          <Link href="/guides/how-to-rent-office-cairo">how to rent an office in Cairo</Link>{" "}
          for the full process step by step.
        </li>
        <li>
          Check{" "}
          <Link href="/guides/office-rental-prices-cairo-2026">2026 rental prices by district</Link>{" "}
          so you know what a fair offer looks like.
        </li>
        <li>
          <Link href="/contact">Talk to a PLACES broker</Link> about your
          office search.
        </li>
      </ol>
    </GuideLayout>
  );
}
