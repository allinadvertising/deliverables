import type { KickoffV2Data } from "@/lib/kickoff/v2-types";

export const productionComponentsKickoffV2: KickoffV2Data = {
  printAriaLabel: "Print Production Components kickoff V2 as PDF",
  footerNote: "Production Components SEO Strategy Kickoff | December 2026",
  cover: {
    clientName: "Production Components",
    subtitle:
      "Your organic search plan for the next three months: clean up the site, then build the pages engineers search for before they buy dispensing equipment.",
  },
  meta: [
    { label: "Period", value: "December 2026 to February 2027" },
    {
      label: "Business objective",
      value: "More equipment inquiries from engineers, Graco fluid handling first, Connecticut and Massachusetts first",
    },
    {
      label: "Roadmap",
      value: "Fix what hurts the site first, then build solution pages for meter mix, adhesive, sealant and fluid dispensing.",
    },
    {
      label: "Platform",
      value: "WordPress and WooCommerce. Our developers make the changes once we have admin access.",
    },
  ],
  summary: {
    title: "Where you stand today",
    objectiveLabel: "Business objective",
    objective:
      "Bring in more equipment inquiries from engineers, starting with Graco meter mix and dispensing systems, and measure parts traffic separately so it does not hide what the equipment pages do.",
    lead:
      "Engineers search for the equipment you sell about 35,000 times a month in the US. Today the site has no page built for those searches:",
    leadBullets: [
      "Searches like meter mix dispense equipment, epoxy dispensing machine and adhesive dispensing systems are 150 to 300 a month each. The sites ranking for them are small specialists, not giants, so the gap is pages, not size.",
      "Your brand pages for BalTec, Fluid Automation and the Graco PR70 already show up on page one or two for their names. They are the base the new pages link to.",
      "Eight older news posts carry hidden links to pharmacy and payday loan sites. Google treats that as spam, so it goes first.",
      "Most of last year's search clicks came from Graco part pages that were removed and now lead nowhere. We need your call on how much of that parts traffic you want back.",
    ],
    emphasis: "Three rules guide the plan:",
    emphasisBullets: [
      "Equipment inquiries come first. Graco meter mix leads, then Fluid Automation, then your other lines on a rolling 90-day plan.",
      "Parts are tracked on their own line, so you always see what the equipment pages bring in.",
      "We do not target Schmidt presses or consumer Graco products (baby gear, paint sprayers).",
    ],
  },
  strategy: {
    title: "3 Month Roadmap",
    gridClassName: "lg:grid-cols-3",
    operatingPrinciple:
      "Clean the site and start tracking inquiries, then publish one page for each kind of equipment engineers search for, then measure and add your next lines.",
    phases: [
      {
        accent: "gold",
        month: "Month 1 · December",
        theme: "Clean up and build the first pages",
        objective:
          "Remove the hidden spam links. Fix the broken Back to Home link on every product page. Set up form and call tracking so we can count inquiries. Confirm with you what happens to the removed Graco part pages, and map the top 300 to their new homes. Create a Solutions section and write the first four pages: meter mix dispense systems, epoxy and adhesive dispensing, sealant dispensing, and a fluid dispensing hub. Rewrite the Graco page and expand the PR70 page. Record a starting baseline.",
        deliverable:
          "Spam cleanup, template fixes, inquiry tracking, redirect map, Solutions section with four new pages, stronger Graco and PR70 pages, baseline",
        businessOutcome:
          "The site is clean, every inquiry is counted, and engineers searching for meter mix and dispensing equipment land on a page built for them.",
      },
      {
        accent: "blue",
        month: "Month 2 · January",
        theme: "Widen the equipment coverage",
        objective:
          "Turn on the redirects for the removed part pages and test them. Write three more Solutions pages: potting and encapsulation, adhesive and sealant supply pumps, and silicone metering. Fix the business listings that show the wrong address and ask Graco and your other principals to list you in their distributor locators.",
        deliverable:
          "Redirects live, three more Solutions pages, corrected listings and locator requests",
        businessOutcome:
          "Seven equipment pages are live, old part links stop leading nowhere, and the site starts earning real links from the brands you represent.",
      },
      {
        accent: "gold",
        month: "Month 3 · February",
        theme: "Measure and add your next lines",
        objective:
          "Compare inquiries and rankings against the baseline. Merge the overlapping Intertech posts and point your guides to the Solutions pages. Start the next lines on the rolling plan: leak testing, part marking, parts feeding and BalTec riveting.",
        deliverable:
          "Results read against the baseline, guide cleanup, next-line page plan",
        businessOutcome:
          "A clear read on which pages bring inquiries, and the next set of lines ready to build.",
      },
    ],
  },
  focus: {
    title: "Five priorities for more equipment inquiries",
    volumeLabel: "Evidence",
    scopeLabel: "Scope impact",
    footnote:
      "Sources: Deep SEO Analysis of December 15, 2026, keyword research of December 16, 2026 (Ahrefs, US), Google Search Console for December 2025 to December 2026, and live page checks on December 16, 2026. Still open: WordPress admin access for our developers, Merchant Center access, and your decisions on presses and parts.",
    items: [
      {
        number: "01",
        title: "Remove the hidden spam links",
        businessObjective: "Protect the site from a Google spam penalty before anything new is built.",
        evidence:
          "Eight news posts carry hidden links to pharmacy and payday loan sites, including the Intertech post Google already shows in its AI answers.",
        volume: "8 posts affected",
        scopeImpact: "One cleanup in Month 1",
        expectedImpact: "The site stops sending spam signals, so the new pages start from a clean record.",
        recommendedAction:
          "Our developer removes the hidden code from all eight posts and we check every post afterwards.",
        status: "First priority · Month 1",
      },
      {
        number: "02",
        title: "Count every inquiry",
        businessObjective: "Judge the work on inquiries, not just traffic.",
        evidence:
          "Google Analytics is in place, but form and call inquiries are not tracked as conversions today.",
        volume: "Forms and calls not tracked",
        scopeImpact: "Setup in Month 1",
        expectedImpact: "Each monthly report shows how many inquiries came from search, and from which page.",
        recommendedAction:
          "We set up form and call tracking and separate equipment inquiries from parts requests.",
        status: "First priority · Month 1",
      },
      {
        number: "03",
        title: "Build a page for each kind of equipment engineers search for",
        businessObjective: "Win the searches engineers make before they pick a brand.",
        evidence:
          "About 35,000 US searches a month across meter mix, adhesive and sealant dispensing, fluid dispensing and silicone metering. The site has no page for them today.",
        volume: "About 35,000 searches a month",
        scopeImpact: "Four pages in Month 1, three in Month 2",
        expectedImpact:
          "Engineers searching for meter mix and dispensing systems find a Production Components page with a clear way to ask for a quote.",
        recommendedAction:
          "We create a Solutions section and write one page per equipment type, starting with meter mix dispense systems, each linked to the Graco and Fluid Automation pages.",
        status: "Core of the plan · Months 1 and 2",
      },
      {
        number: "04",
        title: "Make the Graco and PR70 pages work harder",
        businessObjective: "Turn the brand pages that already rank into pages that lead to a quote.",
        evidence:
          "The Graco PR70 page and the Graco model pages already show up on page one or two for their names, but give engineers little to act on.",
        volume: "Already near page one",
        scopeImpact: "Rewrite in Month 1",
        expectedImpact: "More of the people who already find these pages ask for a quote.",
        recommendedAction:
          "We rewrite the Graco page, expand the PR70 page and link both to the new Solutions pages.",
        status: "Month 1",
      },
      {
        number: "05",
        title: "Decide what to do with the removed Graco part pages",
        businessObjective: "Recover the parts traffic you want back without hiding equipment results.",
        evidence:
          "Most search clicks a year ago came from Graco part pages. Many were removed and now show an error page.",
        volume: "Most of last year's clicks",
        scopeImpact: "Map in Month 1, redirects in Month 2",
        expectedImpact: "Old part links lead somewhere useful again, and parts are reported on their own line.",
        recommendedAction:
          "You tell us which parts you still sell. We map the top 300 old part pages to the right place and turn the redirects on in Month 2.",
        status: "Needs your decision · Month 1",
      },
    ],
  },
  execution: {
    title: "What the work looks like",
    examples: [
      {
        eyebrow: "Solutions page",
        title: "Meter mix dispense systems",
        currentLabel: "Today",
        current: [
          "No page targets meter mix or two-component dispensing searches.",
          "Engineers who search for this equipment land on other distributors' sites.",
        ],
        targetLabel: "After Month 1",
        target: [
          "One page that explains meter mix systems in plain terms, with the PR70 and other Graco models linked.",
          "A clear quote request and phone number on the page.",
        ],
        decision: "Approve the Solutions section and the first four pages.",
        impact: "Engineers find Production Components when they search for the equipment, not just the brand.",
        proof: "We track rankings and inquiries for this page from the baseline.",
      },
      {
        eyebrow: "Site cleanup",
        title: "Product page template",
        currentLabel: "Today",
        current: [
          "Every product page has a Back to Home link that leads to an error page.",
          "Every page loads an icon file from the old theme that no longer exists.",
        ],
        targetLabel: "After Month 1",
        target: ["The link goes to the home page.", "The missing file reference is removed."],
        decision: "Give our developers WordPress admin access.",
        impact: "Visitors and Google stop hitting dead ends on every product page.",
        proof: "We recheck the template live after the change.",
      },
    ],
    artifactsTitle: "Who does what",
    artifacts: [
      {
        title: "Site cleanup and fixes",
        phase: "Month 1",
        evidence: "Spam links, broken template link, missing icon file, page sitemap",
        recommendedAction: "Our developers make the changes once admin access is in place.",
        expectedImpact: "A clean, working site before new pages go live.",
        specialists: "Developer, SEO specialist",
      },
      {
        title: "Solutions pages",
        phase: "Months 1 and 2",
        evidence: "Seven equipment pages, plus the Graco and PR70 rewrites",
        recommendedAction: "We plan and write each page. You review for technical accuracy before it goes live.",
        expectedImpact: "Pages built for the searches engineers make.",
        specialists: "SEO strategist, content writer",
      },
      {
        title: "Tracking and reporting",
        phase: "Month 1 onwards",
        evidence: "Form and call tracking, baseline, monthly report",
        recommendedAction: "We set up tracking and report equipment and parts separately each month.",
        expectedImpact: "You see which pages bring inquiries.",
        specialists: "SEO specialist, account manager",
      },
    ],
  },
  approval: {
    title: "What we need from you",
    gates: [
      {
        label: "Access",
        title: "WordPress admin access",
        timing: "Before Month 1 fixes",
        detail: "Our developers need admin access to remove the spam links and fix the template.",
      },
      {
        label: "Decision",
        title: "Removed Graco part pages",
        timing: "Month 1",
        detail: "Tell us which Graco parts you still sell, so we know where to send the old part pages.",
      },
      {
        label: "Review",
        title: "Solutions pages",
        timing: "Months 1 and 2",
        detail: "You check each page for technical accuracy before it goes live.",
      },
      {
        label: "Access",
        title: "Merchant Center",
        timing: "Month 1",
        detail: "Access to Google Merchant Center so we can review how your parts show in Shopping.",
      },
    ],
    decisions: [
      {
        label: "Presses",
        detail: "Press searches are held out because presses are the Schmidt line. Tell us if any press page is allowed.",
      },
      {
        label: "Graco finishing",
        detail: "Tell us whether Graco finishing and spray equipment is part of what you want to sell online.",
      },
      {
        label: "Business address",
        detail: "Confirm the main address to use in business listings. Some listings show Oxford, CT and others North Canton, OH.",
      },
    ],
  },
};
