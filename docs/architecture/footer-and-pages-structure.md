# Architecture: Pages, Components, and Routing

## Goals
- Clear separation between `pages` (route data) and `components` (UI)
- Strict parent→child routes with consistent naming
- Reusable shells and category modules for fast expansion
- Accessibility (WCAG AA), performance, and maintainability

## Folder Layout

```
pages/
  routes.ts                  # Central route/catalog definitions

components/
  pages/
    common/
      PageShell.tsx          # Reusable page wrapper (header + layout)
    category/
      CategoryList.tsx       # Category listing (grid of items)
      CategoryDetail.tsx     # Category detail shell with CTA
  SiteChrome.tsx             # Header + Footer (semantic + ARIA)
  LandingPage.tsx            # View-based router using ROUTES

sitemap.xml                  # Includes hubs and core pages
```

## Naming Conventions
- Category hubs: `category` (e.g., `alternative`, `bestof`, `faq`)
- Detail pages: `category/slug` (e.g., `alternative/top-seoai-alternatives-2026`)
- Component folders: `components/pages/<module>/<ComponentName>.tsx`
- Route items: `{ id, title, slug }` with `slug` matching the route path

## Routing Rules
- All navigable pages are declared in `pages/routes.ts`
- `LandingPage.tsx` renders:
  - Listing via `CategoryList` for `category`
  - Detail via `CategoryDetail` for `category/{slug}`
- Footer links map to hubs and legal pages

## Parent–Child Relationships
- Parent: hub route (e.g., `alternative`)
- Child: detail route (e.g., `alternative/<slug>`)
- Children are resolved by matching `slug` or `id` inside the parent category list

## Accessibility & Semantics
- Footer uses `role="contentinfo"` and `nav aria-label="Footer navigation"`
- Lists use `role="list"`
- Interactive elements include `focus-visible` outlines

## Performance Practices
- Keep pages light (no heavy runtime assets)
- Reuse `PageShell` and category components instead of duplicating layouts

## How To Add A New Page
1. Add the page to `pages/routes.ts` under the correct category:
   - `{ id: 'my-new-page', title: 'My New Page', slug: 'category/my-new-page' }`
2. Link it from the UI (e.g., footer or internal nav) using the `slug`
3. Verify routing in `LandingPage.tsx` renders the new item automatically
4. If the page needs custom UI beyond the default shell:
   - Create a component under `components/pages/<module>/`
   - Render it from `LandingPage.tsx` when the route matches

## Updating the Sitemap
- Add new hubs or critical subpages to `sitemap.xml`
- Keep legal pages and main hubs present for discoverability

## Expansion Guidelines
- Prefer adding items to `pages/routes.ts` over hardcoding in components
- Keep categories cohesive (Alternative, Best Of, FAQ, Solution, Testimonials, Tools, Product, Company, Expertise)
- Use clear, non-infringing titles (avoid exact competitor phrasing)

## References
- Footer resources and semantics: `components/SiteChrome.tsx`
- Router integration: `components/LandingPage.tsx`
- Central routes catalog: `pages/routes.ts`

