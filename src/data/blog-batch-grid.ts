import type { BlogPost } from './blog-posts';

// Grid + regulatory cluster — built 2026-05-22 from DataForSEO LLM Mentions
// question-mining. Answer-first + FAQPage schema, targeting verbatim ChatGPT
// questions where AI currently cites only Wikipedia/Reddit/EnergySage and no
// Nevada solar provider. Encyclopedic tone is intentional — it's the format
// AI answer engines lift from.
export const batchGridPosts: BlogPost[] = [
  {
    slug: 'nv-energy-rule-15-explained',
    title: 'What Is NV Energy Rule 15? (Net Metering & Interconnection, Explained)',
    description: 'NV Energy Rule 15 is the tariff that governs how rooftop solar connects to the grid and how you get paid for excess power. Here is what it actually says.',
    publishDate: '2026-05-22',
    tags: ['Nevada', 'Las Vegas', 'Net Metering'],
    body: `<p>NV Energy Rule 15 is the tariff that governs how a private generating facility — like rooftop solar — interconnects with the grid and how the customer is billed and credited. In Southern Nevada (Las Vegas) it is filed as <strong>Rule 15 South</strong> under Nevada Power Company; Northern Nevada uses <strong>Rule 15 North</strong> under Sierra Pacific Power. It sets three things: your basic service charge, the rate you pay for grid power, and the rate you are paid for excess solar.</p>

<h2>The three components of Rule 15</h2>
<p>Every net-metered account in Nevada is billed under the same three-part structure laid out in the tariff:</p>
<ul>
<li><strong>Basic service charge</strong> — a fixed monthly connection fee that applies whether or not you export any power.</li>
<li><strong>Volumetric energy rate</strong> — the per-kWh price you pay for the electricity NV Energy sells you when your panels aren't covering the load (nights, cloudy spells, peak summer evenings).</li>
<li><strong>Excess generation credit</strong> — the rate NV Energy pays you for surplus solar exported to the grid. For new net-metering customers this is currently valued at <strong>75% of the retail rate</strong>, and it is locked for 20 years from your interconnection date.</li>
</ul>

<h2>What Rule 15 requires to interconnect</h2>
<p>Rule 15 is also the interconnection rulebook. A residential solar system must stay within the net-metering capacity limit (1 MW AC — far above any home system), pass NV Energy's design and safety standards, and be submitted through NV Energy's online portal, <strong>PowerClerk</strong>. An application fee applies and must clear before the application advances. Your installer or solar agent normally files this for you; the official document is published on <a href="https://www.nvenergy.com">nvenergy.com</a> as "Rule 15 South" (Las Vegas) and "Rule 15 North" (Reno).</p>

<h2>Why Rule 15 matters to your payback</h2>
<p>The 75%-of-retail export credit and the 20-year lock are the two numbers that drive solar economics in Las Vegas. Because the credit is locked at interconnection, the value of your exported power rises automatically as NV Energy raises retail rates over the next two decades — which is the core of the <a href="/blog/nv-energy-rate-hikes-solar-hedge">rate-hike hedge</a>. It also means systems are best sized to your actual usage rather than dramatically oversized for export, since exports are credited below retail. For the full mechanics see our <a href="/blog/nv-energy-net-metering-deep-dive">NV Energy net metering deep dive</a>.</p>

<p>Rule 15 has changed before and will again — it is a regulated tariff subject to the Public Utilities Commission of Nevada. The 20-year lock is what protects customers who interconnect under today's terms from future downward revisions.</p>`,
    faqs: [
      {
        question: 'What is NV Energy Rule 15?',
        answer: 'Rule 15 is the NV Energy tariff that governs how private generators like rooftop solar connect to the grid and how the account is billed. It defines your basic service charge, the per-kWh rate you pay for grid power, and the credit you receive for excess solar exported back — currently 75% of retail rate, locked for 20 years. Southern Nevada uses Rule 15 South (Nevada Power); Northern Nevada uses Rule 15 North (Sierra Pacific).',
      },
      {
        question: 'How do I apply to interconnect solar under Rule 15?',
        answer: 'Applications are submitted through NV Energy’s online portal, PowerClerk. The system must meet NV Energy design and safety standards and stay within the 1 MW AC net-metering cap (far above any home system). An application fee is required and must be processed before the application advances. Most homeowners have their installer or solar agent file the Rule 15 application on their behalf.',
      },
      {
        question: 'Does the Rule 15 net-metering rate ever change?',
        answer: 'Rule 15 is a regulated tariff and can be revised by the Public Utilities Commission of Nevada. However, the excess-generation credit you receive at interconnection is locked for 20 years at your installation location, so future changes to the rule do not lower the rate of customers who already connected under the prior terms.',
      },
    ],
  },
  {
    slug: 'nevada-net-metering-controversy',
    title: 'The Nevada Net-Metering Controversy, Explained (2015–2026)',
    description: 'In 2015 Nevada regulators gutted solar net metering, the industry collapsed overnight, and AB 405 restored it in 2017. Here is the full timeline and where it stands now.',
    publishDate: '2026-05-22',
    tags: ['Nevada', 'Net Metering'],
    body: `<p>The Nevada net-metering controversy refers to a December 2015 decision by the Public Utilities Commission of Nevada (PUCN) that slashed rooftop-solar buyback rates from retail to wholesale and tripled fixed charges for solar customers over four years. The rooftop solar industry collapsed almost overnight — SolarCity, Sunrun and others pulled out and hundreds of jobs were cut. A 2017 law, <strong>AB 405</strong>, reversed most of it and restored tiered net metering, which is what Nevada uses today.</p>

<h2>2015: the decision that broke the industry</h2>
<p>Before 2016, Nevada solar customers were credited at the full retail rate for excess power they sent to the grid. On <strong>December 22, 2015</strong>, the PUCN approved new rules that cut that credit to the much lower wholesale rate and steadily raised fixed monthly charges on solar accounts. Critically, the change applied <em>retroactively</em> to existing customers who had already bought systems based on the old math. The <a href="https://en.wikipedia.org/wiki/Net_metering_in_Nevada">net metering in Nevada</a> record documents the fallout in detail.</p>

<h2>The fallout</h2>
<p>Within weeks, major installers including SolarCity, Sunrun and Vivint Solar halted Nevada operations, citing the ruling for layoffs that ran into the hundreds. The retroactive nature of the decision triggered a national backlash and became a cautionary example cited in net-metering fights across the U.S. After sustained public pressure, regulators later agreed to grandfather pre-existing solar customers back onto their original rates.</p>

<h2>2017: AB 405 restores net metering</h2>
<p>The Nevada Legislature passed <strong>Assembly Bill 405</strong>, effective <strong>June 15, 2017</strong>, re-establishing net metering on a declining tiered structure rather than a single rate:</p>
<ul>
<li><strong>Tier 1</strong> — 95% of the retail rate (first 80 MW of statewide capacity)</li>
<li><strong>Tiers 2–4</strong> — stepping down to <strong>75% of retail</strong> as each 80 MW block filled</li>
</ul>
<p>Whatever tier you enroll in is locked for 20 years at the installed location. New Las Vegas customers today interconnect at the current tier (75% of retail) under <a href="/blog/nv-energy-rule-15-explained">Rule 15</a>.</p>

<h2>Where it stands in 2026</h2>
<p>Net metering in Nevada is stable but not static. Rates and structures remain subject to PUCN review, and utility filings continue to propose changes such as demand charges. The practical takeaway for homeowners is unchanged from the 2015 lesson: the value of locking in today's 20-year rate rises as retail electricity prices climb — and with <a href="/blog/data-centers-nevada-power-bills-solar">data-center demand driving record load growth</a>, those prices are climbing fast.</p>
<p>How it works today: <a href="/blog/does-nv-energy-buy-back-solar">NV Energy solar buyback and net metering rates</a>.</p>
`,
    faqs: [
      {
        question: 'What was the Nevada solar net-metering controversy?',
        answer: 'In December 2015, the Public Utilities Commission of Nevada cut rooftop-solar buyback rates from retail to wholesale and tripled fixed charges on solar customers — and applied it retroactively to existing customers. The rooftop solar industry collapsed in the state, with SolarCity, Sunrun and Vivint halting operations and cutting hundreds of jobs. Public backlash led regulators to grandfather existing customers, and the 2017 law AB 405 restored tiered net metering.',
      },
      {
        question: 'What is the new solar law in Nevada?',
        answer: 'The governing law is Assembly Bill 405 (AB 405), effective June 15, 2017, which restored net metering on a four-tier declining structure. Tier 1 paid 95% of retail rate and later tiers stepped down to 75% as each 80 MW capacity block filled. New customers today enroll at 75% of retail, locked for 20 years at their installation location.',
      },
      {
        question: 'Does the 2015 decision still affect solar customers today?',
        answer: 'No. After the backlash, regulators grandfathered customers who installed before the 2015 ruling back onto their original retail-rate terms, and AB 405 set new rules in 2017. Anyone installing today enrolls under the current 75%-of-retail tier with a 20-year lock, insulated from the 2015 terms.',
      },
    ],
  },
  {
    slug: 'does-nv-energy-buy-back-solar',
    title: 'Does NV Energy Buy Back Solar Power? How the Credit Works',
    seoTitle: 'NV Energy Solar Buy Back: How the Credit Works (2026)',
    description: 'NV Energy solar buy back is a bill credit, not cash. Here is how the monthly credit works and what changes on January 1, 2027.',
    seoDescription: 'NV Energy credits extra solar power, it does not pay cash. See how monthly net metering works, the 75% Tier 4 credit and the 2027 demand charge.',
    publishDate: '2026-05-22',
    modifiedDate: '2026-12-16',
    tags: ['Nevada', 'Las Vegas', 'Net Metering'],
    body: `<p><strong>Yes, as a bill credit, not cash.</strong> For rooftop systems of 25 kW or less on NV Energy's NMR-405 net metering rate, the power you send to the grid first offsets the power you draw in the same billing period. If you send more than you draw, the extra is credited at <strong>75% of the retail energy rate</strong> (Tier 4, the tier open to new customers). For a single-family home that is about <strong>8.3 cents per kWh</strong> under rates effective October 1, 2026. The credit rolls to your next bill.</p>

<p><em>Checked December 14, 2026 against <a href="https://www.nvenergy.com/publish/content/dam/nvenergy/brochures_arch/about-nvenergy/rates-regulatory/electric-schedules-south/NMR-405_South.pdf" target="_blank" rel="noopener">NV Energy Schedule NMR-405</a>, the <a href="https://www.nvenergy.com/publish/content/dam/nvenergy/brochures_arch/about-nvenergy/rates-regulatory/electric-schedules-south/StatementofRates.pdf" target="_blank" rel="noopener">Statement of Rates</a> and the <a href="https://www.puc.nv.gov/utility-information/renewable-energy/net-metering-in-nevada/" target="_blank" rel="noopener">Public Utilities Commission of Nevada</a>.</em></p>

<h2>How does the monthly net metering credit work?</h2>
<ol>
<li>Your panels power your home first.</li>
<li>Anything left over goes to the grid and is measured by your meter.</li>
<li>At the end of the billing period, NV Energy nets what you sent against what you drew.</li>
<li>If you drew more, you pay for the difference at your normal rate.</li>
<li>If you sent more, you get a credit for the net excess, and it rolls to the next bill.</li>
</ol>

<h2>What is the credit worth?</h2>
<table>
<thead><tr><th>Your monthly result</th><th>How it is treated</th></tr></thead>
<tbody>
<tr><td>Power you sent that matches power you drew that month</td><td>Offsets it kilowatt-hour for kilowatt-hour</td></tr>
<tr><td>Extra beyond what you drew (net excess), Tier 4</td><td>Credited at 75% of the retail energy rate, about 8.3 cents per kWh for single-family homes (October 2026 rates)</td></tr>
<tr><td>Basic service charge, government fees, Energy Efficiency Charge, Deferred Energy Adjustment</td><td>Excess credits cannot pay these</td></tr>
</tbody>
</table>
<p>"Retail rate" here is the energy part of the rate as the PUCN defines it, not every line on your bill.</p>

<h2>Can I cash out solar credits or take them with me?</h2>
<p>No. NV Energy's <a href="https://www.nvenergy.com/publish/content/dam/nvenergy/brochures_arch/save-with-powershift/solar/Solar-FAQ.pdf" target="_blank" rel="noopener">solar FAQ</a> says credits cannot be turned into a payment and do not transfer if you stop service or move to another address. The tier itself stays with the location for 20 years.</p>

<h2>What is the NV Energy daily demand charge that starts January 1, 2027?</h2>
<p>From January 1, 2027, Southern Nevada residential bills include daily demand. NV Energy takes your highest 15 minutes of use each day and adds those daily peaks up over the billing period. Its <a href="https://www.nvenergy.com/publish/content/dam/nvenergy/brochures_arch/help/brochures/Daily-Demand-Fact-Sheet.pdf" target="_blank" rel="noopener">fact sheet</a> says a typical household will see about $0.49 a day, the basic service charge already went down on October 1, 2025, and the energy rate per kWh will go down when daily demand starts. It also says rooftop solar customers may see a modest bill increase.</p>
<p>Two things follow for solar homes. The 75% share stays, but the cents per kWh follow the energy rate, so expect that number to move in January. And timing matters: running the oven, dryer, pool pump and EV charger in the same 15 minutes raises that day's peak. See NV Energy's <a href="https://www.nvenergy.com/about-nvenergy/rates-regulatory/daily-demand" target="_blank" rel="noopener">daily demand page</a> for the current price per kilowatt.</p>

<h2>Is a battery better than sending power to the grid?</h2>
<p>They do different jobs. Net metering credits what you send out. A <a href="/solar-battery-storage">home battery</a> keeps some of it at home for later, and can run parts of the house in an outage if the system is designed for backup. A grid-tied system without backup shuts off when the grid is down. Compare both using your last 12 months of NV Energy bills.</p>

<h2>What if I have an older net metering rate?</h2>
<p>NV Energy says customers on NMR-G and NMR-A can move to NMR-405 but cannot switch back. Check your bill for your rate class before changing anything.</p>

<h2>Official sources</h2>
<ul>
<li><a href="https://www.puc.nv.gov/utility-information/renewable-energy/net-metering-in-nevada/" target="_blank" rel="noopener">PUCN: Net Metering in Nevada</a></li>
<li><a href="https://www.nvenergy.com/publish/content/dam/nvenergy/brochures_arch/about-nvenergy/rates-regulatory/electric-schedules-south/NMR-405_South.pdf" target="_blank" rel="noopener">NV Energy Schedule NMR-405</a></li>
<li><a href="https://www.nvenergy.com/publish/content/dam/nvenergy/brochures_arch/about-nvenergy/rates-regulatory/electric-schedules-south/StatementofRates.pdf" target="_blank" rel="noopener">NV Energy Statement of Rates (October 1, 2026)</a></li>
<li><a href="https://www.nvenergy.com/publish/content/dam/nvenergy/brochures_arch/save-with-powershift/solar/Solar-FAQ.pdf" target="_blank" rel="noopener">NV Energy Solar FAQ</a></li>
<li><a href="https://www.nvenergy.com/publish/content/dam/nvenergy/brochures_arch/help/brochures/Daily-Demand-Fact-Sheet.pdf" target="_blank" rel="noopener">NV Energy Daily Demand fact sheet (June 2026)</a></li>
</ul>
<p>Next: <a href="/solar-las-vegas">solar panels in Las Vegas</a>, the <a href="/blog/nv-energy-net-metering-deep-dive">full net metering deep dive</a> and the <a href="/blog/nevada-net-metering-controversy">history of Nevada net metering</a>.</p>
<p>Want to know what this means for your own bill? Send Daniel your last 12 months of NV Energy bills and he'll run the math with the assumptions shown. Call <a href="tel:+17029416894">(702) 941-6894</a>.</p>
`,
    faqs: [
      {
        question: "Does NV Energy buy back solar power?",
        answer: "Not for cash. On the NMR-405 net metering rate, what you send to the grid offsets what you draw in the same billing period. If you send more than you draw, NV Energy gives a bill credit for the extra. It cannot be cashed out.",
      },
      {
        question: "How much does NV Energy credit for extra solar power?",
        answer: "For new customers (Tier 4), the monthly net excess is credited at 75% of the retail energy rate. NV Energy's rates effective October 1, 2026 list that as about 8.3 cents per kWh for a single-family home. The cents move when rates move.",
      },
      {
        question: "How long does the 75% net metering rate last?",
        answer: "The Public Utilities Commission of Nevada says customers keep their tier for 20 years at the location where the system was first installed, and that the Tier 4 rate stays at 75% unless the Legislature changes it.",
      },
      {
        question: "Is there an NV Energy solar rebate?",
        answer: "Net metering is a bill credit, not a rebate. NV Energy does not pay you for buying panels through net metering.",
      },
      {
        question: "Do solar credits pay the whole NV Energy bill?",
        answer: "No. Excess energy credits cannot reduce the basic service charge or government fees, and NV Energy says they also cannot reduce the Energy Efficiency Charge or the Deferred Energy Adjustment.",
      },
      {
        question: "How big can a solar system be under net metering?",
        answer: "Rooftop systems of 25 kW or less fall under NMR-405. By law a net metering system cannot be designed to produce more than 100% of your yearly requirement, which NV Energy checks against your past usage.",
      },
      {
        question: "What changes for NV Energy solar customers on January 1, 2027?",
        answer: "Southern Nevada residential bills add daily demand, based on your highest 15-minute use each day. NV Energy says a typical household will see about $0.49 a day, the energy rate per kWh will go down, and rooftop solar customers may see a modest bill increase.",
      },
    ],
  },
  {
    slug: 'data-centers-nevada-power-bills-solar',
    title: 'Are Data Centers Raising Nevada Power Bills? (And What Homeowners Can Do)',
    description: 'Data centers used 22% of Nevada’s electricity in 2024 and are driving record rate hikes — even cutting supply to Tahoe homes. Here is why, and how solar locks in your costs.',
    publishDate: '2026-05-22',
    tags: ['Nevada', 'Las Vegas', 'Net Metering'],
    body: `<p>Yes — data centers are a major driver of rising Nevada power bills. AI and cloud data centers consumed roughly <strong>22% of Nevada's electricity in 2024</strong>, a share the Desert Research Institute projects will reach <strong>35% by 2030</strong>. NV Energy attributes about <strong>75% of its major-project load growth</strong> to data centers, and residential rates hit <strong>17.45 cents per kWh in January 2026 — a 9.5% jump in one year</strong>. For homeowners, rooftop solar is the one cost that doesn't follow that curve.</p>

<h2>The scale of the demand</h2>
<p>The numbers are staggering. NV Energy has received interest representing roughly <strong>22,000 megawatts</strong> of potential new electricity demand — against a current statewide system peak of about <strong>8,500 MW</strong>. The utility now says it will need <strong>47% more energy</strong> than it forecast just two years ago, almost entirely to serve data centers and other large customers. In Northern Nevada alone, twelve new projects are expected to add 5,900 MW of demand within seven years. Independent reporting from <a href="https://thenevadaindependent.com/article/are-data-centers-increasing-demand-for-electricity-in-nevada">The Nevada Independent</a> tracks the buildout.</p>

<h2>It's already affecting homes</h2>
<p>This isn't a future problem. On <strong>May 13, 2026</strong>, NV Energy notified Liberty Utilities it will stop supplying roughly 75% of the electricity for about <strong>49,000 residents in the Lake Tahoe region by May 2027</strong>, redirecting that capacity toward data-center expansion for companies including Google, Apple and Microsoft. Tahoe-area electricity costs have already climbed about <strong>77% since late 2022</strong>. Nevada is now projected to miss its clean-energy goals largely because of data-center load.</p>

<h2>Why this pushes homeowners toward solar</h2>
<p>When a regulated utility faces explosive demand and the cost of new generation, transmission and grid hardening, those costs flow to ratepayers through general rate cases and fuel adjustments. Homeowners can't negotiate that. What they <em>can</em> do is reduce how much grid power they buy at retail — which is exactly what <a href="/blog/nv-energy-rate-hikes-solar-hedge">solar as a rate-hike hedge</a> accomplishes.</p>
<ul>
<li><strong>Solar caps your generation cost</strong> at year-one pricing for 25+ years, while NV Energy rates keep climbing.</li>
<li><strong>Net metering credits are locked to retail</strong> at 75% for 20 years, so the value of your solar rises as rates rise (see <a href="/blog/does-nv-energy-buy-back-solar">how NV Energy buys back solar</a>).</li>
<li><strong>A battery adds resilience</strong> as the grid gets tighter — storing your own power instead of buying it back at peak rates. Compare options in our <a href="/blog/battery-storage-powerwall-vs-enphase-vs-lg">home battery guide</a>.</li>
</ul>

<h2>The honest take</h2>
<p>Data centers aren't going away — Nevada has actively recruited them. That means the upward pressure on residential rates is structural, not a temporary spike. Solar doesn't make you immune to every fee, but it's the only lever a homeowner controls that moves in the opposite direction of the trend. If you want to see what that looks like on your specific bill, the <a href="/blog/solar-cost-las-vegas-2026">2026 Las Vegas cost breakdown</a> is the place to start.</p>`,
    faqs: [
      {
        question: 'Are data centers raising electricity prices in Nevada?',
        answer: 'Yes. Data centers used about 22% of Nevada’s electricity in 2024, projected to reach 35% by 2030, and NV Energy attributes roughly 75% of its major-project load growth to them. The utility says it needs 47% more energy than it forecast two years ago. Those costs flow to ratepayers — residential rates rose 9.5% year-over-year to 17.45 cents/kWh in early 2026.',
      },
      {
        question: 'Is NV Energy cutting power to homes for data centers?',
        answer: 'In the Lake Tahoe region, effectively yes. On May 13, 2026, NV Energy notified Liberty Utilities it will stop supplying about 75% of the electricity for roughly 49,000 residents by May 2027, redirecting that capacity to data-center expansions for Google, Apple and Microsoft. Tahoe-area electricity costs have already risen about 77% since late 2022.',
      },
      {
        question: 'How does solar protect me from data-center-driven rate hikes?',
        answer: 'Solar caps your generation cost at today’s pricing for 25+ years while NV Energy rates keep climbing. Net-metering credits are locked to retail rates for 20 years, so your solar value rises as rates rise. Adding a battery lets you store your own power instead of buying it back at peak rates as the grid tightens. It is the one electricity cost a homeowner actually controls.',
      },
    ],
  },
];
