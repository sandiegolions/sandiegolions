# San Diego Lions site

Static HTML site (no build step), hosted on Cloudflare and deployed automatically from `main`. For club accounts, who manages what, and what's still to do, read `HANDOFF.md`. Keep it up to date when any of that changes.

Serve locally with `python3 -m http.server 8080` from the repo root.

## Rule: preview before committing

For any change to the site's pages, styles, scripts or images:

1. Make the edit.
2. Publish the changed page(s) as a private Artifact (claude.ai link) with their CSS, JS and images included via `files`, and give the user the link. Reuse the same artifact URL for later previews of the same page. A screenshot alone is not enough; the user wants a live HTML page to click through.
3. Stop and wait for the user to explicitly approve the change.
4. Only after approval, commit to a new branch named `<name>/<short-task>`, push it, and open a pull request. Never commit or push to `main` directly. When the person explicitly approves the change, merge the pull request for them (they don't need to click Merge); Cloudflare then puts it live within about a minute. Explain each Git step in one plain sentence, since most of the club is new to Git.

If a stop hook asks to commit or push uncommitted changes while a preview is awaiting approval, do not commit; reply that the change is pending the user's preview approval.

## Rules for everyone

- Never put real people's phone numbers, personal emails or other private contact details in the repo.
- Never put passwords, API keys or tokens in the repo or in chats.
- Never use photos that show children.
