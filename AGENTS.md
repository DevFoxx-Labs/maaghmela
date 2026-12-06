<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project rules (Magh Mela)

- Follow the owner's global rules: DPDP compliance first, Hugeicons free set only, security by design, database safety, engineering workflow, feature flow docs, Core Web Vitals.
- Before a task, read `docs/design/DESIGN.md` (tokens, components, layout), `changes/CHANGELOG.md` and `docs/known-gaps.md`.
- After a task, add a change log entry, update `docs/features/<feature>.md` and the gaps, and put owner-only items in `docs/owner-todo.md`.
- Never hard-code Mela dates or legal/contact facts. Dates and snan days live in `lib/content/edition.ts`. Mela start/end come from an official source only. Snan days may be shown from the Hindu panchang **only** with `bathingDatesStatus: "provisional"` (labelled on every page, no snan Event schema) until the official notice; never cite a private site as the source; contact details live in env/config.
- Adding personal data, a tracker, an embed or a third-party processor: update `lib/consent/cookie-registry.ts` and the notices in `lib/legal/notices/` (EN + HI, bump `version`) in the same change, and run `pnpm check:legal`. See `docs/features/legal-and-consent.md`.
