<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All company content lives in `src/data/company.ts`; pages read from it instead of hard-coding facts, so editing one file updates the whole site.
- Text wrapped in `[square brackets]` is an unconfirmed placeholder and must be rendered through `Field` (`src/components/site/Field.tsx`) so it stays visibly marked until replaced; pass `onImage` when it sits over photography.
- Glass surfaces use the `glass` / `glass-strong` / `glass-deep` (light text over photos) utilities and tokens in `src/styles.css`; never hand-roll blur/opacity in components, so the look stays consistent.
- Enquiry validation lives in `src/lib/enquiry.ts` (zod) with tests in `src/test/enquiry.test.ts`; change both together.
- Page side padding comes from the `container-site` / `page-gutter` utilities only, so the gutter is changed in one place.
- Named portfolio projects use only supplied descriptions and approved media; empty image fields render pending-photo slots so sample imagery cannot be mistaken for real project documentation.
- The shared header detects the home route for its photo-overlay treatment; other pages retain the standard header and scrolling gathers all controls into the glass pill.

- Architecture photos use optimized JPG or PNG CDN asset pointers; the home hero preloads responsive sources to avoid desktop-sized transfers on small screens.
- Project detail pages share one data-driven template with a four-photo gallery and supplied description, keeping portfolio entries consistent without invented case-study claims.
- Legacy sample project URLs redirect to the portfolio list rather than claiming a relationship to a real project.
