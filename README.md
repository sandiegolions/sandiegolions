# San Diego Lions AFC website

Plain HTML/CSS/JS. No build step, no framework. Hosted on Cloudflare (Workers), deployed automatically from the `main` branch of this repo.

## What's in here

| File | Page |
|---|---|
| `index.html` | Homepage |
| `schedule.html` | Full schedule (games & socials) |
| `board.html` | Meet the Board |
| `life-members.html` | Life Members timeline |
| `sponsors.html` | Sponsors |
| `contact.html` | Contact form (to be switched from Netlify Forms to a Google Sheet + club Gmail before launch) |
| `thanks.html` | Shown after someone submits the contact form |
| `css/tokens.css` | Brand colors, spacing, corner radii. Change a color here and it changes everywhere |
| `js/site.js` | Phone menu + schedule filter |
| `images/` | Logos and club photos |

## Hosting

- **Repo:** `sandiegolions/sandiegolions` in the club's GitHub org.
- **Host:** the club's Cloudflare account, project `sandiegolions`. Test address: https://sandiegolions.sandiegolionsafc.workers.dev
- Every merge into `main` redeploys the site automatically in under a minute.

## Before switching the domain

1. Replace the two Netlify forms (`contact.html` and the homepage "Reach out" form) with the Google Sheet + Apps Script receiver, and test both on the workers.dev address.
2. Audit the domain's DNS and email settings on Squarespace.
3. In Cloudflare, add `sandiegolions.com` as a custom domain for the `sandiegolions` project and set the DNS records it shows.
4. **Only after** the site loads on sandiegolions.com, cancel the Squarespace website plan. Keep the domain registration active.

## Making changes later

Never change `main` directly. Either ask Claude (Code session on this repo) to make the change, or edit a file on GitHub (pencil icon) and choose **Create a new branch and start a pull request**. A board member reviews and merges the pull request, and Cloudflare redeploys within about a minute.

- **Next game (homepage):** in `index.html`, search for `NEXT GAME`. Follow the comment.
- **Schedule events:** in `schedule.html`, search for `ADD EVENTS HERE`. Copy the example block for each game or social.
- **Life members:** in `life-members.html`, search for `ADD LIFE MEMBERS HERE`.
- **Board photos / sponsor logos:** upload the image to `images/`, then follow the comment above the board list or sponsor list.
- **Colors:** `css/tokens.css`.

## Before launch: still to fill in

- [ ] Confirm training time (site says 5:30–7:30 PM; old site also listed 6–8 PM)
- [ ] PayPal donate link: `sponsors.html`, two buttons currently `href="#"`
- [ ] "Add to your calendar" link: `schedule.html`, currently `href="#"`
- [ ] Life members: only Michael Ross ("Rossi", 2026) is listed; add the rest
- [ ] Sponsor logos (currently text tiles) and board member photos (currently initials)
- [ ] Contact form fields: check against what the club wants to collect
