import type { KickoffV2Data } from "@/lib/kickoff/v2-types";

export const pedalCommanderKickoffV2: KickoffV2Data = {
  printAriaLabel: "Print Pedal Commander kickoff V2 as PDF",
  footerNote: "Pedal Commander SEO Strategy Kickoff | December 2026",
  cover: {
    clientName: "Pedal Commander",
    subtitle:
      "Your organic search plan for the next three months: fix what points Google to the wrong pages, then make the vehicle product pages win the searches of people who are ready to buy.",
  },
  meta: [
    { label: "Period", value: "December 2026 to March 2027" },
    {
      label: "Business objective",
      value: "Grow organic revenue again, led by the vehicle product pages and the homepage",
    },
    {
      label: "Roadmap",
      value:
        "Fix the site settings that hold pages back, then sharpen the product pages, comparisons and reviews that sit right before a purchase.",
    },
    {
      label: "Platform",
      value: "Shopify Plus. Our developers make the theme and settings changes once we have staff access.",
    },
  ],
  summary: {
    title: "Where you stand today",
    objectiveLabel: "Business objective",
    objective:
      "Bring organic revenue back up. It was $697K in 2026 to mid December, about half of the 2023 level, so the plan puts the pages that sell first.",
    lead: "Most of your organic revenue comes from two places, and the blog does not sell:",
    leadBullets: [
      "The homepage brings 42% of organic revenue and the vehicle product pages 36%. The blog brings 69% of organic visits but only 5.6% of organic revenue.",
      "Buyers search for you by name with their vehicle or model number, like pedal commander ram 1500 or pedal commander pc31. Several of your biggest vehicles sit on page one or two for their own name instead of the top spot.",
      "Canonical tags on every blog article and 30 landing collections point Google to the wrong page, and about 500 filter pages compete with the real ones. These go first.",
      "Shoppers comparing you with Pedal Monster and Roar Pedal, or reading reviews and transmission claims, mostly find other sites' answers today.",
    ],
    emphasis: "Three rules guide the plan:",
    emphasisBullets: [
      "Pages that sell come first: the vehicle product pages, the homepage, comparisons and reviews.",
      "No new general car blog posts. Blog work goes only to posts that can lead to a product.",
      "We do not chase the competitor's own name or vehicle parts catalogs. Those results belong to other kinds of stores.",
    ],
  },
  strategy: {
    title: "3 Month Roadmap",
    gridClassName: "lg:grid-cols-3",
    operatingPrinciple:
      "Fix the canonical tags that point Google to the wrong pages, then make every vehicle page win its own searches, then help the right blog posts send readers to a product.",
    phases: [
      {
        accent: "gold",
        month: "Month 1 · December 10 to January 10",
        theme: "Fix the base and sharpen the pages that sell",
        objective:
          "Fix the canonical tags on blog articles and landing collections. Build and turn on a redirect map for one-product collections and removed pages. Check the Google tags and record a revenue starting point. Rewrite the titles of the top 25 vehicle products. Write a Find your Pedal Commander page for model numbers, rebuild the Pedal Monster and Roar Pedal comparisons, add a reviews and FAQ page, build a throttle controllers collection, add a clear homepage heading and proof, and write a best settings guide. Replace the 21 small Shopping images before January 31. Merge duplicate blog posts. Deliver the UX and conversion review.",
        deliverable:
          "Site settings fixed, redirects live, tag and revenue check, 25 product titles, six new or rebuilt pages, Shopping images, blog merges, UX and conversion review",
        businessOutcome:
          "Google gets a clear signal on every page, and shoppers who search by vehicle, model number, competitor or reviews land on a page built to sell.",
      },
      {
        accent: "blue",
        month: "Month 2 · January 10 to February 10",
        theme: "Product pages and blog posts that lead to a product",
        objective:
          "Remove the duplicate filter pages from Google once the model number page is live, and keep the ones that rank. Add FAQ and comparison blocks to the product page and fix the mobile layout so Add to Cart shows sooner. Add a vehicle selector and product block to product-related blog posts, and update the first 10 of them.",
        deliverable:
          "Duplicate filter pages removed from Google, stronger product page template, vehicle selector on blog posts, 10 posts updated",
        businessOutcome:
          "Product pages answer buyers' questions on the page, and blog readers can reach the right product in one click.",
      },
      {
        accent: "gold",
        month: "Month 3 · February 10 to March 10",
        theme: "Speed, the next guide and the first results",
        objective:
          "Remove unused apps that slow the mobile site. Write a Jeep Wrangler performance upgrades guide that points to the product. Compare revenue and rankings against the Month 1 starting point and plan the next quarter.",
        deliverable: "Faster mobile pages, Jeep Wrangler guide, results against the starting point, next quarter plan",
        businessOutcome: "A faster site on phones and a clear read on which pages bring sales.",
      },
    ],
  },
  focus: {
    title: "Five priorities for more organic revenue",
    volumeLabel: "Evidence",
    scopeLabel: "Scope impact",
    footnote:
      "Sources: Deep SEO Analysis and keyword research of December 16, 2026 (Ahrefs, US), Google Search Console for December 2025 to December 2026, Google Analytics for January 1 to December 15, 2026, and live page checks on December 16, 2026. Still open: Shopify staff access for our developers, a Cloudflare allowlist for our crawler, and the decisions listed at the end.",
    items: [
      {
        number: "01",
        title: "Point Google to the right blog and collection pages",
        businessObjective: "Give Google the right page signals before anything new is built.",
        evidence:
          "Every blog article and 30 landing collections tell Google to look at another page instead. About 500 filter pages are open to Google and compete with the real ones.",
        volume: "About 1,500 pages affected",
        scopeImpact: "Settings fixed in Month 1, filter pages in Month 2",
        expectedImpact: "Google reads and ranks the pages you actually want shoppers to find.",
        recommendedAction:
          "Our developer fixes the theme setting for articles and collections. Duplicate filter pages come out of Google once the model number page exists.",
        status: "First priority · Month 1",
      },
      {
        number: "02",
        title: "Make each vehicle page win its own searches",
        businessObjective: "Turn searches like pedal commander ram 1500 into product page visits.",
        evidence:
          "pedal commander ram 1500 averages position 7, 4runner position 11 and f150 position 14. The Ram 1500 has three overlapping product pages that split the search.",
        volume: "About 7,300 brand and vehicle searches a month",
        scopeImpact: "Top 25 titles in Month 1, product template in Month 2",
        expectedImpact: "More shoppers land on the right vehicle page, which converts at about 1%.",
        recommendedAction:
          "We rewrite titles and headings as Pedal Commander Throttle Response Controller for each vehicle, and pick one page per vehicle.",
        status: "Core of the plan · Months 1 and 2",
      },
      {
        number: "03",
        title: "Give model numbers a home",
        businessObjective: "Catch owners and shoppers who search a model number like PC31.",
        evidence:
          "Model number searches bring about 3,700 clicks a year but land on whichever page mentions the code, sometimes a foreign market copy.",
        volume: "About 3,700 clicks a year",
        scopeImpact: "One page in Month 1",
        expectedImpact: "Each model number leads to one page that lists the vehicles it fits and links to the product.",
        recommendedAction: "We write a Find your Pedal Commander page that lists every model and its vehicles.",
        status: "Month 1",
      },
      {
        number: "04",
        title: "Answer comparisons and reviews on your own pages",
        businessObjective: "Win shoppers in the last step before they buy.",
        evidence:
          "pedal commander reviews is searched 900 times a month and problems sits at position 10. A Banks video and Pedal Monster pages shape the comparison results today.",
        volume: "About 5,000 review and comparison searches a month",
        scopeImpact: "Three pages in Month 1, product page blocks in Month 2",
        expectedImpact: "Shoppers comparing brands read your facts, warranty and guarantee first.",
        recommendedAction:
          "We rebuild the Pedal Monster and Roar Pedal comparisons and write a reviews and FAQ page that answers the transmission and warranty questions.",
        status: "Month 1",
      },
      {
        number: "05",
        title: "Point the right blog posts at a product",
        businessObjective: "Get sales from the blog traffic you already have.",
        evidence:
          "Blog posts carry 69% of organic visits but buy at 0.02%. Product-related posts like throttle lag already rank first and send almost no one to a product.",
        volume: "About 40 product-related posts",
        scopeImpact: "Template in Month 2, first 10 posts updated in Month 2",
        expectedImpact: "Readers with a throttle problem see the product for their vehicle on the first screen.",
        recommendedAction:
          "Our developer adds a vehicle selector and product block to these posts, and we update the first 10. No new general car topics.",
        status: "Month 2",
      },
    ],
  },
  execution: {
    title: "What the work looks like",
    examples: [
      {
        eyebrow: "Vehicle product page",
        title: "Pedal Commander for Ram 1500",
        currentLabel: "Today",
        current: [
          "Three product pages compete for pedal commander ram 1500, which averages position 7.",
          "The title does not say what the product is or which years it fits.",
        ],
        targetLabel: "After Month 1",
        target: [
          "One main page per Ram generation, titled Pedal Commander Throttle Response Controller for Ram 1500.",
          "FAQ and comparison answers on the page from Month 2.",
        ],
        decision: "Approve the title format and pick the main Ram 1500 page.",
        impact: "Ram 1500 shoppers land on one clear page that sells.",
        proof: "We track the position and revenue of this page from the starting point.",
      },
      {
        eyebrow: "Comparison page",
        title: "Pedal Commander vs Pedal Monster",
        currentLabel: "Today",
        current: [
          "The comparison post sits at position 6, behind a Banks article and forums.",
          "It reads like a blog post with no clear path to buy.",
        ],
        targetLabel: "After Month 1",
        target: [
          "A side-by-side table: build quality, warranty, 30-day guarantee, app and support.",
          "A vehicle selector that leads straight to the right product.",
        ],
        decision: "Confirm the facts we can state about warranty, guarantee and app features.",
        impact: "Shoppers comparing brands read your side first and can buy from the same page.",
        proof: "We track rankings and sales from this page each month.",
      },
    ],
    artifactsTitle: "Who does what",
    artifacts: [
      {
        title: "Site settings and speed",
        phase: "Months 1 to 3",
        evidence: "Blog and collection settings, redirects, filter pages, mobile speed",
        recommendedAction: "Our developers make the changes in the Shopify theme and settings.",
        expectedImpact: "Google reads the right pages and phones load faster.",
        specialists: "Developer, SEO specialist",
      },
      {
        title: "Pages that sell",
        phase: "Months 1 and 2",
        evidence: "25 product titles, model number page, comparisons, reviews and FAQ, collection, homepage",
        recommendedAction: "We plan and write each page. You review facts and claims before they go live.",
        expectedImpact: "Pages built for the searches buyers make.",
        specialists: "SEO strategist, content writer",
      },
      {
        title: "Tracking and reporting",
        phase: "Month 1 onwards",
        evidence: "Google tag check, revenue starting point, monthly report",
        recommendedAction: "We check the tags, set the starting point and report organic revenue each month.",
        expectedImpact: "You see which pages bring sales.",
        specialists: "SEO specialist, account manager",
      },
    ],
  },
  approval: {
    title: "What we need from you",
    gates: [
      {
        label: "Access",
        title: "Shopify staff access",
        timing: "Before Month 1 fixes",
        detail: "Our developers need theme and settings access to fix the page settings and add the redirects.",
      },
      {
        label: "Access",
        title: "Cloudflare allowlist",
        timing: "Month 1",
        detail: "Cloudflare blocks our site crawler today. An allowlist lets us check every page after each fix.",
      },
      {
        label: "Approval",
        title: "Product title format",
        timing: "Month 1",
        detail:
          "Approve titles in the form Pedal Commander Throttle Response Controller for each vehicle, and one main page per vehicle.",
      },
      {
        label: "Review",
        title: "Comparison and reviews pages",
        timing: "Month 1",
        detail: "You check the claims about Banks, Pedal Monster, warranty and transmission safety before they go live.",
      },
    ],
    decisions: [
      {
        label: "Ram 1500 pages",
        detail: "Three Ram 1500 product pages overlap. Tell us which one stays as the main page for each generation.",
      },
      {
        label: "Market folders",
        detail:
          "The Spanish, Portuguese and other market folders get about 16% of clicks. Tell us whether they are part of this plan.",
      },
      {
        label: "Shipping protection",
        detail:
          "The $6.95 shipping protection is preselected at checkout. We recommend making it opt-in; the UX and conversion review covers why.",
      },
      {
        label: "Sister stores",
        detail:
          "Your other country stores point Google to blog pages that do not exist here. Their developer needs to fix those links.",
      },
    ],
  },
};
