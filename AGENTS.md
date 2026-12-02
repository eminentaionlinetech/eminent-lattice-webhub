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

Keep the initial marketplace experience on the root route; navigation destinations are in-page sections because the catalog is presented as one page.

Keep the six website demos as data-driven entries on a shared `/preview/$slug` route, so every listing has its own shareable preview while the marketplace remains the root experience.

Create Korapay payment sessions only in a validated TanStack server function; the secret key must never enter browser code, and checkout URLs must be HTTPS on Korapay's checkout host.

Persist payment and inventory state in Lovable Cloud; only server-verified payments may claim a listing or release its per-site credentials, never browser redirects or unverified callbacks.

Generate buyer website-source ZIPs from client-safe per-listing templates, separate from payment handlers, so packages cannot include marketplace secrets.

Use Nitro's Vercel preset for production deployment so server-verified payments, webhooks, and credential delivery remain server-side; keep deployment configuration separate from page presentation.
