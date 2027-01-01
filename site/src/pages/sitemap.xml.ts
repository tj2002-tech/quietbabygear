const pages = [
  ["/", "2026-11-26", "weekly", "1.0"],
  ["/best/baby-nasal-aspirators/", "2026-11-30", "weekly", "0.9"],
  ["/deals/black-friday-baby-deals/", "2026-12-11", "weekly", "0.8"],
  ["/articles/", "2027-01-01", "weekly", "0.8"],
  ["/articles/best-baby-playpen-for-small-spaces/", "2027-01-01", "monthly", "0.8"],
  ["/articles/best-muslin-swaddle-blanket/", "2026-12-30", "monthly", "0.8"],
  ["/articles/cloth-diapers-for-newborns-cost/", "2026-12-28", "monthly", "0.8"],
  ["/articles/best-bedside-bassinet-for-newborns/", "2026-12-26", "monthly", "0.8"],
  ["/articles/best-air-purifier-for-baby-nursery/", "2026-12-24", "monthly", "0.8"],
  ["/articles/best-baby-swing-under-100/", "2026-12-22", "monthly", "0.8"],
  ["/articles/best-lightweight-stroller-for-travel/", "2026-12-16", "monthly", "0.8"],
  ["/articles/best-white-noise-machine-for-newborns/", "2026-12-14", "monthly", "0.8"],
  ["/articles/best-bottle-warmer-for-breast-milk/", "2026-12-12", "monthly", "0.8"],
  ["/articles/best-baby-monitor-for-nursery/", "2026-12-11", "monthly", "0.8"],
  ["/articles/nasal-aspirator-mold-risk-and-drying-guide/", "2026-12-08", "monthly", "0.8"],
  ["/articles/safest-nasal-aspirator-for-infants/", "2026-12-06", "monthly", "0.8"],
  ["/articles/nosefrida-filter-replacement-guide/", "2026-12-07", "monthly", "0.8"],
  ["/articles/electric-nasal-aspirator-for-congested-baby/", "2026-12-02", "monthly", "0.8"],
  ["/articles/grownsy-vs-nosefrida/", "2026-11-30", "monthly", "0.8"],
  ["/articles/best-nasal-aspirator-for-3am/", "2026-11-28", "monthly", "0.8"],
  ["/articles/how-to-clean-nosefrida-at-night/", "2026-11-26", "monthly", "0.8"],
  ["/articles/best-nasal-aspirator-for-newborns/", "2026-11-20", "monthly", "0.8"],
  ["/articles/quietest-electric-nasal-aspirator/", "2026-11-22", "monthly", "0.8"],
  ["/articles/nosefrida-vs-electric-nasal-aspirator/", "2026-11-24", "monthly", "0.8"],
  ["/articles/best-baby-deals-black-friday-2026/", "2026-11-25", "monthly", "0.8"],
  ["/tests/", "2026-11-18", "weekly", "0.9"],
  ["/tests/nosefrida-cleaning-reset-what-to-rinse/", "2026-07-12", "monthly", "0.8"],
  ["/tests/grownsy-warning-card-backflow-chamber-drying/", "2026-06-19", "monthly", "0.8"],
  ["/tests/nosefrida-vs-grownsy-at-3am/", "2026-06-19", "monthly", "0.9"],
  ["/tests/easiest-baby-nasal-aspirator-to-clean-at-3am/", "2026-11-18", "monthly", "0.6"],
  ["/methodology/", "2026-06-19", "monthly", "0.8"],
  ["/methodology/3am-cleaning-test/", "2026-06-19", "monthly", "0.8"],
  ["/lab-notes/", "2026-06-19", "weekly", "0.8"],
  ["/lab-notes/nosefrida-grownsy-first-reset-notes/", "2026-06-19", "monthly", "0.7"],
  ["/about/", "2026-06-04", "monthly", "0.6"],
  ["/affiliate-disclosure/", "2026-06-04", "yearly", "0.3"],
  ["/privacy/", "2026-06-04", "yearly", "0.3"],
  ["/checklist/", "2026-06-04", "monthly", "0.5"]
] as const;

export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(([path, lastmod, changefreq, priority]) => `  <url>
    <loc>https://quietbabygear.com${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`)
  .join("\n")}
</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml"
    }
  });
}
