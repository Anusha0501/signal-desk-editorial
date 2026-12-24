# Signal desk

A personal editorial desk for an X (or any short-form) account.

Anyone can use it. Open **Your account**, set a handle, a name, what you cover, and the voice rules. The queue holds research briefs, two draft angles, an editable post, approval, a schedule, and a note on what worked after you post.

It does not publish for you. Copy the approved post and send it yourself.

Data stays in the browser (localStorage). There is no account server and no shared database, so one person's queue never overwrites another's.

Seed briefs are generic engineering examples. **Reset** restores them and clears the profile.

Source for the desk lives in `src/components/desk.tsx`, `src/lib/desk-store.ts`, `src/lib/seed.ts`, and `src/lib/desk-types.ts`.
