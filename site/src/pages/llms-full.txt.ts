// Full page index for AI systems, served at /llms-full.txt.
// Entries mirror sitemap.xml.ts (same pages, same order); title, summary
// and topics are each page's own H1, meta description and H2 headings,
// harvested from the live site on 2026-12-16. When adding a page, add its
// entry here alongside sitemap.xml.ts and public/llms.txt, and bump
// UPDATED. Astro emits this endpoint on every build, like sitemap.xml.ts.
const UPDATED = "2027-01-02";

const pages = [
  {
    "url": "https://quietbabygear.com/",
    "title": "QuietBabyGear | Real-world baby gear testing",
    "summary": "QuietBabyGear tests baby gear under real-world sleep-deprived parenting conditions, focusing on cleaning time, sound, leakage, and one-handed use.",
    "topics": [
      "Testing metrics",
      "Latest testing work",
      "Get the 3AM checklist"
    ]
  },
  {
    "url": "https://quietbabygear.com/best/baby-nasal-aspirators/",
    "title": "Best baby nasal aspirator for 3AM cleanup",
    "summary": "Two aspirators tested at 3AM, one compared on specs. NoseFrida resets fastest at 60-90 seconds and stays silent; Grownsy is easier to start at $39.99. Prices verified December 4, 2026.",
    "topics": [
      "The shortlist",
      "Compare at a glance",
      "How we chose this list",
      "Affiliate disclosure"
    ]
  },
  {
    "url": "https://quietbabygear.com/deals/black-friday-baby-deals/",
    "title": "Black Friday baby deals 2026: nasal aspirator shortlist",
    "summary": "Black Friday 2026 baby deals from our own testing: NoseFrida resets fastest at 60–90 seconds and stays silent; Grownsy is the tested electric pick at $39.99. Updated December 11, 2026.",
    "topics": [
      "The Black Friday shortlist",
      "Compare at a glance",
      "How we chose this list",
      "Affiliate disclosure"
    ]
  },
  {
    "url": "https://quietbabygear.com/articles/",
    "title": "Articles",
    "summary": "QuietBabyGear buying guides and explainers built on first-party testing: cleaning time, sound, and maintenance friction under real-world sleep-deprived parenting conditions.",
    "topics": []
  },
  {
    "url": "https://quietbabygear.com/articles/best-baby-playpen-for-small-spaces/",
    "title": "Best Baby Playpen for Small Spaces: Why 50x50 Beats Bigger",
    "summary": "Angelbliss BP05 50x50 foldable playpen at $159.99 (25% code ABNY25 on Jan 1, 2027, pre-order shipping after Jan 20) vs the larger 71x59 format: footprint, fold, canopy and unstated specs compared. Spec comparison, price verified January 1, 2027.",
    "topics": ["The shortlist at a glance", "Full parameter comparison", "Footprint is the decision, not features", "Fold, canopy, and the specs the page does not state", "Safe use: a play space, not a sleep space", "FAQ"]
  },
  {
    "url": "https://quietbabygear.com/articles/best-muslin-swaddle-blanket/",
    "title": "Best Muslin Swaddle Blanket for Newborns: 6-Layer vs Single-Layer",
    "summary": "HardNok 6-layer 43x43 muslin at $18.99 vs classic single-layer 47x47 cotton muslin: size, warmth, wash count and safe-swaddle limits compared. Spec comparison, price verified December 30, 2026.",
    "topics": ["The shortlist at a glance", "Full parameter comparison", "Layers are the decision, not prints", "How many swaddle blankets do you actually need?", "Safe swaddling limits worth knowing before you buy", "FAQ"]
  },
  {
    "url": "https://quietbabygear.com/articles/cloth-diapers-for-newborns-cost/",
    "title": "Cloth Diapers for Newborns: What a Full Stash Really Costs",
    "summary": "A newborn cloth diaper stash costs about $121.56 on Amazon or $171.96 direct for 24 Mama Koala 3.0 pocket diapers. Stash math, fit limits and break-even vs disposables. Prices verified December 28, 2026.",
    "topics": ["The shortlist at a glance", "Full parameter comparison", "How many cloth diapers does a newborn actually need?", "Amazon vs direct: the same diaper, two prices", "The math: cloth stash vs disposables", "FAQ"]
  },
  {
    "url": "https://quietbabygear.com/articles/best-bedside-bassinet-for-newborns/",
    "title": "Best Bedside Bassinet for Newborns: Rocking, Budget, or Playard Combo",
    "summary": "Uuoeebb 2-in-1 at $79.99 vs Angelbliss BN08 rocking at $209.99 vs BCR03-PRO 5-in-1 at $269.99: bed-height fit, weight limits and cost per month compared. Spec comparison, prices verified December 26, 2026.",
    "topics": ["The shortlist at a glance", "Full parameter comparison", "First, the rules that matter more than the brand", "The math: cost per month of use", "FAQ"]
  },
  {
    "url": "https://quietbabygear.com/articles/best-air-purifier-for-baby-nursery/",
    "title": "Best Air Purifier for a Baby Nursery: Quiet HEPA, No Ozone",
    "summary": "Dreo 539 at $69.97 vs Dreo 338 at $89.95: AHAM CADR, room size, noise and filter costs compared. Mechanical HEPA, no ozone. Spec comparison, prices verified December 24, 2026.",
    "topics": ["The shortlist at a glance", "Full parameter comparison", "First, the rules that matter more than the brand", "FAQ"]
  },
  {
    "url": "https://quietbabygear.com/articles/best-baby-swing-under-100/",
    "title": "Best Baby Swing Under $100 for Colicky Babies: One Honest Shortlist",
    "summary": "Under $100, one verifiable swing: the AnshaBaby electric swing at $89.99, five speeds, timers, 5-point harness, 20 lb limit. Spec comparison, not hands-on tested. Prices verified December 22, 2026.",
    "topics": [
      "The shortlist",
      "Safety rules that matter more than the brand",
      "What $89.99 actually buys",
      "The math: cost per month of use",
      "What you give up under $100",
      "How to choose between the two finishes",
      "FAQ"
    ]
  },
  {
    "url": "https://quietbabygear.com/articles/best-lightweight-stroller-for-travel/",
    "title": "Best Lightweight Stroller for Travel: Buy the Fold, Not the Label",
    "summary": "Buy the fold, not the cabin label: Joolz Aer2 for frequent flying, UPPAbaby Minu V3 as everyday crossover, Cybex Libelle 2 and gb Pockit+ for the stricter US cabin box. No verified prices; plain links only. Checked December 16, 2026.",
    "topics": [
      "The shortlist",
      "First, the rule that decides everything: three numbers, not \"cabin approved\"",
      "Joolz Aer2 — the frequent-flyer pick (spec comparison)",
      "UPPAbaby Minu V3 — the everyday crossover (spec comparison)",
      "Bugaboo Butterfly 2 — roomy seat, fast fold (spec comparison)",
      "Cybex Libelle 2 — the true cabin-box fold (spec comparison)",
      "gb Pockit+ All-Terrain — smallest carry (spec comparison)",
      "Which one for your trip?"
    ]
  },
  {
    "url": "https://quietbabygear.com/articles/best-white-noise-machine-for-newborns/",
    "title": "Best White Noise Machine for Newborns: Far, Low, and Timed Beats Loud and Close",
    "summary": "Buy for placement and control, not maximum volume: Hatch Rest+ for a nursery system, Yogasleep Dohm Classic for a real fan with no app, Hushh 2 or Dreamegg D11 Max for travel. No verified prices; plain links only. Checked December 14, 2026.",
    "topics": [
      "The shortlist",
      "First, the rule that decides everything: far, low, timed",
      "Hatch Rest+ 2nd Gen — the nursery system (spec comparison)",
      "Yogasleep Dohm Classic — the real-fan simple pick (spec comparison)",
      "Dreamegg D11 Max — the long-battery portable (spec comparison)",
      "Yogasleep Hushh 2 — the clip-on for naps on the go (spec comparison)",
      "Frida Baby 3-in-1 — sound, light, and a wake clock later (spec comparison)",
      "Which one for your newborn?"
    ]
  },
  {
    "url": "https://quietbabygear.com/articles/best-bottle-warmer-for-breast-milk/",
    "title": "Best Bottle Warmer for Breast Milk: Gentle Water Baths, Fast Steam, and When You Need Neither",
    "summary": "If your baby takes milk cold, skip the warmer entirely. If not, buy a gentle water-bath model: Philips Avent Premium Fast, Baby Brezza Smart, or Grownsy 8-in-1 at $30.98. Prices verified December 12, 2026.",
    "topics": [
      "The shortlist",
      "First, the rule that decides everything: gentle beats fast",
      "Philips Avent Premium Fast — the simple pick (spec comparison)",
      "Baby Brezza Smart — two methods, honestly separated (spec comparison)",
      "Grownsy 8-in-1 Fast — the verified-value pick (spec comparison)",
      "Grownsy Fast Double — for twins, do the arithmetic (spec comparison)",
      "Dr. Brown's Deluxe — warming plus sterilizing (spec comparison)",
      "Which one for your kitchen?",
      "Affiliate disclosure"
    ]
  },
  {
    "url": "https://quietbabygear.com/articles/best-baby-monitor-for-nursery/",
    "title": "Best Baby Monitor for Nursery: A No-Nonsense Guide to Wi-Fi, No-Wi-Fi, and Audio-Only",
    "summary": "For most nurseries, buy a video monitor with a dedicated parent screen and no required subscription. The eufy E21 is the strongest all-rounder at $249.99, with a two-camera bundle at $389.98. Prices verified December 10, 2026.",
    "topics": [
      "The shortlist",
      "Decide the connection first — it matters more than the camera",
      "eufy E21 — the strongest all-rounder (spec comparison)",
      "Infant Optics DXR-8 PRO — the best no-Wi-Fi video monitor (spec comparison)",
      "Nanit Pro — the smart monitor, if you will actually use the data (spec comparison)",
      "VTech DM221 — if you only need sound (spec comparison)",
      "Babyvue BV6 — for the back seat, not the nursery (spec comparison)",
      "The three video monitors, side by side",
      "Setting it up in the nursery",
      "Which one for your nursery?",
      "Affiliate disclosure"
    ]
  },
  {
    "url": "https://quietbabygear.com/articles/nasal-aspirator-mold-risk-and-drying-guide/",
    "title": "Nasal Aspirator Mold Risk and Drying Guide: How to Keep Every Part Dry",
    "summary": "Mold grows where water sits undisturbed — the chamber, the tube, the seams. Rinse the reusable parts, shake the water out, and let everything air-dry before storage. The tested Grownsy is $39.99. Prices verified December 8, 2026.",
    "topics": [
      "Where mold actually grows in a nasal aspirator",
      "The drying routine, step by step",
      "Drying compared: the three models on our shortlist",
      "How to tell if mold has already started",
      "Storage: the part of drying most people skip",
      "Which one dries fastest for your household?",
      "Affiliate disclosure"
    ]
  },
  {
    "url": "https://quietbabygear.com/articles/safest-nasal-aspirator-for-infants/",
    "title": "Safest Nasal Aspirator for Infants: What \"Safe\" Actually Means, and Which One to Pick",
    "summary": "Safety is about handling, not a score: suction control, tip fit, cleaning, and readiness. The tested GROWNSY is $39.99; the silent NoseFrida resets fastest. Prices verified December 6, 2026.",
    "topics": [
      "What makes a nasal aspirator safe to use",
      "The shortlist, compared on handling safety",
      "NoseFrida — the most control, and the most honest design",
      "GROWNSY — the tested electric, and the safest electric we have actually used",
      "Braun Nasal Aspirator 1 (BNA100US) — promising specs, untested by us",
      "Momcozy BreezyClear — the strongest spec on paper, also untested",
      "How to use any aspirator more safely",
      "Which one is safest for your baby?",
      "Affiliate disclosure"
    ]
  },
  {
    "url": "https://quietbabygear.com/articles/nosefrida-filter-replacement-guide/",
    "title": "NoseFrida Filter Replacement Guide: When to Swap It, How to Do It, and What Happens If You Skip It",
    "summary": "Replace the NoseFrida hygiene filter with every use: it is the one part you cannot rinse and reuse, and the reset is not finished until one is in place. Prices verified December 4, 2026.",
    "topics": [
      "What the filter does, and where it sits",
      "When to replace the filter",
      "How to replace the filter, step by step",
      "What happens if you skip it or reuse it",
      "How many filters to keep on hand",
      "The filter cost vs. the electric alternatives",
      "Affiliate disclosure"
    ]
  },
  {
    "url": "https://quietbabygear.com/articles/electric-nasal-aspirator-for-congested-baby/",
    "title": "Electric Nasal Aspirator for a Congested Baby: What Actually Helps (and What to Skip)",
    "summary": "An electric aspirator helps a congested baby only after saline loosens the mucus. The tested Grownsy is $33.99; the silent NoseFrida resets fastest. Prices verified December 2, 2026.",
    "topics": [
      "What an electric aspirator can — and cannot — do",
      "The shortlist, for a congested baby",
      "How to use an electric aspirator on a congested baby",
      "The GROWNSY: the tested electric option",
      "The manual alternative: NoseFrida, tested",
      "What about the other two electrics on our shortlist?",
      "Affiliate disclosure"
    ]
  },
  {
    "url": "https://quietbabygear.com/articles/grownsy-vs-nosefrida/",
    "title": "GROWNSY vs NoseFrida: Which Nasal Aspirator Should You Actually Buy?",
    "summary": "Two aspirators tested by us, head to head: the manual NoseFrida is silent and resets in about 60–90 seconds; the electric Grownsy starts with one button and measured about 46 dB on its lowest setting. Grownsy $33.99 verified November 30, 2026.",
    "topics": [
      "GROWNSY vs NoseFrida at a glance",
      "The NoseFrida: silence and speed, with a filter",
      "The GROWNSY: one button, no mouth suction, slower cleanup",
      "Where each one actually wins",
      "What about the other models?",
      "Affiliate disclosure"
    ]
  },
  {
    "url": "https://quietbabygear.com/articles/best-nasal-aspirator-for-3am/",
    "title": "Best Nasal Aspirator for 3AM: What Actually Works When the Baby Is Congested and Everyone Is Half Asleep",
    "summary": "The manual Frida Baby NoseFrida is the best nasal aspirator for 3AM in our timed testing — completely silent and resets in about 60–90 seconds. The tested electric alternative is the GROWNSY at about 46 dB on its lowest setting. Prices verified November 28, 2026.",
    "topics": [
      "What actually matters at 3AM",
      "The four models, for 3AM use",
      "3AM comparison",
      "The bedside setup that makes 3AM work",
      "Affiliate disclosure"
    ]
  },
  {
    "url": "https://quietbabygear.com/articles/how-to-clean-nosefrida-at-night/",
    "title": "How to Clean NoseFrida at Night (Without Waking the Baby or Losing the Filter)",
    "summary": "Cleaning a NoseFrida at night takes about 60–90 seconds in our timed test — the fastest reset we have measured. The step parents actually miss at 3AM is the filter: if there is no clean filter within reach, the fastest aspirator in the house is not ready to use. Prices verified November 26, 2026.",
    "topics": [
      "Why night cleaning is a different job",
      "The 60–90 second reset, step by step",
      "The filter is the hidden step",
      "NoseFrida vs Grownsy at night: the cleanup gap",
      "The bedside setup that makes night cleaning work",
      "Affiliate disclosure"
    ]
  },
  {
    "url": "https://quietbabygear.com/articles/best-nasal-aspirator-for-newborns/",
    "title": "Best Nasal Aspirator for Newborns: What Actually Works at 3AM",
    "summary": "For a newborn, the best nasal aspirator is the one you can use gently, quietly, and with the fewest steps while half awake. NoseFrida resets fastest at 60–90 seconds and stays silent; Grownsy is the tested electric alternative at $33.99. Prices verified November 20, 2026.",
    "topics": [
      "The shortlist for newborns",
      "Compare at a glance",
      "How to choose for a newborn",
      "Affiliate disclosure"
    ]
  },
  {
    "url": "https://quietbabygear.com/articles/quietest-electric-nasal-aspirator/",
    "title": "Quietest Electric Nasal Aspirator: What We Actually Measured",
    "summary": "The only electric nasal aspirator we have measured is the GROWNSY at about 46 dB on its lowest setting. Momcozy and Braun are marketed as quiet but untested by us, and the manual NoseFrida is silent. Prices verified November 22, 2026. Reviewed January 2, 2027; prices are the November 22, 2026 snapshot.",
    "topics": [
      "The answer at a glance",
      "The shortlist for quiet operation",
      "Compare at a glance",
      "How to judge \"quiet\" before you buy",
      "FAQ",
      "Sources and evidence",
      "Affiliate disclosure"
    ]
  },
  {
    "url": "https://quietbabygear.com/articles/nosefrida-vs-electric-nasal-aspirator/",
    "title": "NoseFrida vs Electric Nasal Aspirator: Which One Should You Actually Buy?",
    "summary": "The manual NoseFrida is silent and resets in about 60–90 seconds in our timed test; the tested electric Grownsy reads about 46 dB on its lowest setting but takes about twice as long to clean up. Prices verified November 24, 2026.",
    "topics": [
      "The two we actually tested",
      "NoseFrida vs electric: the head-to-head",
      "What about the other electrics on our shortlist?",
      "How to decide in one minute",
      "Affiliate disclosure"
    ]
  },
  {
    "url": "https://quietbabygear.com/articles/best-baby-deals-black-friday-2026/",
    "title": "Best Baby Deals Black Friday 2026: What We Verified",
    "summary": "Grownsy $33.99 and Momcozy $49.99 are the standing prices we verified on November 25, 2026 — no Black Friday-exclusive drops. A guide to judging baby deals honestly, from the tested nasal aspirator shortlist.",
    "topics": [
      "How to judge a baby deal before you buy it",
      "The verified picks",
      "Compare at a glance",
      "Affiliate disclosure"
    ]
  },
  {
    "url": "https://quietbabygear.com/tests/",
    "title": "Tests",
    "summary": "QuietBabyGear baby gear testing results, protocols, and comparison articles.",
    "topics": []
  },
  {
    "url": "https://quietbabygear.com/tests/nosefrida-cleaning-reset-what-to-rinse/",
    "title": "NoseFrida Cleaning Reset: What Actually Needs to Be Rinsed?",
    "summary": "QuietBabyGear's first-party NoseFrida cleaning reset notes: what parts need rinsing, what happens to the disposable filter, and why reset is fast but not friction-free.",
    "topics": [
      "What needs to be rinsed?",
      "The disposable filter is the hidden step",
      "Why the reset is fast",
      "What makes it not friction-free?",
      "How it compares with Grownsy cleanup",
      "Practical 3AM reset checklist",
      "Affiliate disclosure"
    ]
  },
  {
    "url": "https://quietbabygear.com/tests/grownsy-warning-card-backflow-chamber-drying/",
    "title": "Grownsy Warning Card Notes: Backflow, Chamber, and Drying",
    "summary": "QuietBabyGear's first-party notes on the Grownsy Electric Nasal Aspirator warning card, including mucus backflow, storage chamber capacity, drying, charging, and cleanup friction.",
    "topics": [
      "Why this warning card matters",
      "Backflow warning",
      "Storage chamber limit",
      "Keep the chamber clean and dry",
      "Cannot use while charging",
      "What this means at 3AM",
      "How this connects to our main test",
      "Affiliate disclosure"
    ]
  },
  {
    "url": "https://quietbabygear.com/tests/nosefrida-vs-grownsy-at-3am/",
    "title": "NoseFrida vs Grownsy at 3AM",
    "summary": "A first-round QuietBabyGear pilot test comparing Frida Baby NoseFrida and Grownsy Electric Nasal Aspirator for cleaning reset, parts friction, sound, and one-handed use.",
    "topics": [
      "What we compared",
      "Why only two products?",
      "Early finding 1: NoseFrida has fewer device problems, but a real hesitation problem",
      "Early finding 2: Grownsy feels easier to begin, but harder to fully reset",
      "Photo notes",
      "First-round data",
      "What we would buy first for this test",
      "Affiliate disclosure"
    ]
  },
  {
    "url": "https://quietbabygear.com/tests/easiest-baby-nasal-aspirator-to-clean-at-3am/",
    "title": "Easiest Baby Nasal Aspirator to Clean at 3AM",
    "summary": "Timed 3AM cleaning results so far: NoseFrida resets in about 60-90 seconds, Grownsy in about 120-180 seconds. See the full shortlist for all four models.",
    "topics": [
      "Short conclusion",
      "Data table",
      "How we test"
    ]
  },
  {
    "url": "https://quietbabygear.com/methodology/",
    "title": "How we test baby gear when parents are tired.",
    "summary": "How QuietBabyGear tests baby gear cleaning time, sound level, leakage, one-handed use, battery drain, and mold-risk friction.",
    "topics": [
      "What we do not test",
      "Core metrics",
      "Standard testing environment",
      "Evidence rules"
    ]
  },
  {
    "url": "https://quietbabygear.com/methodology/3am-cleaning-test/",
    "title": "What is a 3AM Cleaning Test?",
    "summary": "QuietBabyGear's 3AM Cleaning Test explains how we measure baby gear cleanup friction under tired, low-light parent conditions.",
    "topics": [
      "3AM is a scenario, not a literal requirement",
      "What we measure",
      "What counts as cleaning reset time?",
      "What this test does not claim"
    ]
  },
  {
    "url": "https://quietbabygear.com/lab-notes/",
    "title": "Lab Notes",
    "summary": "Dated QuietBabyGear lab notes from baby gear cleaning, sound, leakage, and maintenance tests.",
    "topics": []
  },
  {
    "url": "https://quietbabygear.com/lab-notes/nosefrida-grownsy-first-reset-notes/",
    "title": "NoseFrida and Grownsy first reset notes",
    "summary": "First QuietBabyGear lab note comparing NoseFrida and Grownsy cleanup reset friction, sound, and parent handling notes.",
    "topics": [
      "Products checked",
      "Raw reset notes",
      "What surprised us",
      "What needs a follow-up"
    ]
  },
  {
    "url": "https://quietbabygear.com/about/",
    "title": "Not another best-baby-gear list.",
    "summary": "QuietBabyGear is a micro consumer research lab testing baby gear under real-world sleep-deprived parenting conditions.",
    "topics": [
      "Editorial line"
    ]
  },
  {
    "url": "https://quietbabygear.com/affiliate-disclosure/",
    "title": "Affiliate Disclosure",
    "summary": "QuietBabyGear affiliate disclosure and editorial independence policy.",
    "topics": []
  },
  {
    "url": "https://quietbabygear.com/privacy/",
    "title": "Privacy Policy",
    "summary": "QuietBabyGear privacy policy.",
    "topics": []
  },
  {
    "url": "https://quietbabygear.com/checklist/",
    "title": "The 3AM Baby Congestion Setup Checklist",
    "summary": "A QuietBabyGear printable bedside setup checklist for tired night-time baby gear use.",
    "topics": []
  }
];

export function GET() {
  const articles = pages.filter(
    (p) => p.url.includes("/articles/") && !p.url.endsWith("/articles/")
  ).length;
  const lines = [
    "# QuietBabyGear \u2014 Full Page Index for AI Systems",
    "",
    "> QuietBabyGear is a micro consumer research site that tests baby gear handling, cleaning, sound, and maintenance friction under real-world sleep-deprived parenting conditions.",
    "",
    `Total pages: ${pages.length} (${articles} articles) \u00b7 Last updated: ${UPDATED}`,
    "Short index: https://quietbabygear.com/llms.txt \u00b7 Sitemap: https://quietbabygear.com/sitemap.xml",
    "Each entry below is one page on this site: its title, canonical URL,",
    "summary (the page's own meta description) and section topics.",
    "QuietBabyGear does not provide medical advice, diagnosis, treatment",
    "guidance, or symptom evaluation.",
    "",
    "## Pages",
    ""
  ];
  for (const page of pages) {
    lines.push(`### ${page.title}`);
    lines.push(`- URL: ${page.url}`);
    lines.push(`- Summary: ${page.summary}`);
    if (page.topics.length > 0) {
      lines.push(`- Topics: ${page.topics.join("; ")}`);
    }
    lines.push("");
  }
  return new Response(lines.join("\n").trimEnd() + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8"
    }
  });
}
