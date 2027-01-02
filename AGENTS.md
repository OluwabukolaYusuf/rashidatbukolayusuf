# Project rules

- Use the router-derived sitemap helper in `src/lib/sitemap.ts`; every route must explicitly declare `staticData.sitemap` so service endpoints are never accidentally listed.
- MCP SDK routes are app-owned to preserve explicit sitemap exclusions; keep their existing SDK handlers when updating route metadata.
