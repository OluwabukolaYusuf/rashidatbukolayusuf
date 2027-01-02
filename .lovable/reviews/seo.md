# Recruiter-focused SEO review

8 stored findings are failing. All completed scans are stale, so the table below is historical, not a current Google ranking report.

| Finding | Level | State |
| --- | --- | --- |
| Add a guide on building AI tools for Special Education | low | failing |
| Meta title and description are too long | low | failing |
| Social preview is missing URL reference | low | failing |
| Add Person schema to the portfolio | low | failing |
| Google Search Console isn't fully set up | mid | failing |
| AI summary is missing | low | failing |
| Crawler rules are missing | mid | failing |
| Sitemap is missing | mid | failing |
| Content and headings are well-structured | mid | passing |
| Home page is reachable | low | passing |
| AI assistants can see your site as markdown | low | passing |
| Search engines see your fully-rendered pages | low | passing |
| Page basics are set | low | passing |

## What the current checks confirm

The published portfolio serves its content without JavaScript. Its homepage already has a suitable-length title and description, a canonical URL, an og:url and Person structured data. Its robots.txt and sitemap.xml currently return 404. The root search defaults still describe a storyteller and educator and attribute the page to Lovable rather than Rashidat.

No accessible Google Search Console connection was found. Whether Google has indexed the portfolio and which searches it appears for remain unknown.

## Proposed corrections

- Use “Rashidat Oluwabukola Yusuf | Data Analyst Portfolio” as the search title and “Dubai-based data analyst Rashidat Oluwabukola Yusuf. Explore Excel dashboards, Python sales analysis, Power BI projects, case studies and CV.” as the description, consistently across search and sharing defaults.
- Correct the author attribution and enrich the professional structured data with the existing public GitHub link, Dubai location, and a connected WebSite identity. Do not describe in-view qualifications as completed.
- Add a router-derived sitemap containing only the public portfolio page, with no invented update date, and add crawler guidance pointing to it. Keep private and service endpoints out of the sitemap.
- Add a short factual llms.txt summary of the public portfolio for AI readers; this is supplementary and not a Google ranking guarantee.
- Offer Google Search Console connection and ownership verification separately; it requires your Google authorization and may require publishing before verification and sitemap submission.

The old Special Education content recommendation is unrelated to the data-analysis goal and will not be implemented or marked fixed. Findings already addressed will be checked against the current page rather than causing duplicate tags. No visible portfolio copy, project claims, qualifications, URLs or layout will be changed.

These changes will need publishing before reaching the live site. Google decides when to crawl and rank the page; SEO changes cannot guarantee placement or recruiter visits.
