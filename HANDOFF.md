# San Diego Lions: how our tech is set up

The one place to look for which club accounts exist, who manages them, how to update the website, and what is still to do. Last updated: December 30, 2026.

**Never write passwords, 2FA codes, API keys or personal phone numbers/emails in this file.** Logins live in [the club's shared password manager — to be decided].

## Club accounts

| Account | Signed in as | Who manages it | Used for |
|---|---|---|---|
| Google (Gmail, Drive, Sheets) | the club Gmail | [board to decide] | Club email, form replies, shared files |
| GitHub | `SDLions1` (owner of the `sandiegolions` org) | Toast (`sjloper824`, owner); Pest (`DIYsailing-lang`, member); JV (invited) | Website code |
| Cloudflare | the club Gmail | Toast (admin on the `sandiegolions` site) | Hosts the website |
| Claude (Pro) | the club Gmail | [board to decide] | "San Diego Lions" Project: website repo, design system, club instructions |
| Squarespace | [owner to confirm] | [owner to confirm] | Current live site and the sandiegolions.com domain |
| Meta (Facebook + Instagram) | [to move to the club's business account] | Currently Toast | Social posts |
| Mailchimp | [to confirm] | Currently Toast | Email campaigns |
| Zapier (club) | the club Gmail; connected to the club Claude | [board to decide] | Future automations for social, email and forms (nothing built yet) |
| Zapier (Toast's) | Toast's account | Toast | Daily check that scheduled posts went live; moves to the club account after Australia Day |

Org members on GitHub have **Write** access: they can push changes to the site, but can't change repo settings or delete repos.

## The website

- **Code:** GitHub repo `sandiegolions/sandiegolions`. Plain HTML, no build step.
- **Hosting:** Cloudflare, project `sandiegolions`. Every push to `main` redeploys within about a minute.
- **Test address:** https://sandiegolions.sandiegolionsafc.workers.dev
- **Live address:** sandiegolions.com still points at the old Squarespace site until the domain switch (see "Still to do").

### How to update the site (no Git knowledge needed)

1. Sign in to claude.ai (club account, or your own account with GitHub connected).
2. Click the **</>** (Code) icon, start a new session and pick the repo **sandiegolions/sandiegolions**.
3. Say what you want changed, e.g. "update the next game to Jan 10 vs Orange County".
4. Claude sends you a private preview link. Click through it.
5. Reply "approved" (or ask for changes). Claude commits the change straight to `main`. The site updates within a minute.

Nothing goes live until someone approves the preview. Claude never pushes straight to `main`.

### Giving someone else access

- **GitHub:** an org owner goes to github.com/sandiegolions → **People** → **Invite member**. They can then connect GitHub in their own Claude (Plugins → GitHub) and follow the steps above.
- **Claude Project:** the club is on Claude Pro, which can't share Projects. People use their own Claude with the repo instead. If the board wants a shared Project, upgrade the club to a Claude Team plan.

## Where things live

| What | Where |
|---|---|
| Website code and this file | GitHub `sandiegolions/sandiegolions` |
| Brand and design system (colours, fonts, logos, channel guides) | Club Claude Project → Context; source in the recruitment repo `brand/` folder |
| Website form replies | People tab of the Lions Recruitment Pool sheet, plus an email to the club Gmail. Script and setup: `integrations/website-forms/` |
| Recruitment plan, lifecycle, outreach drafts | Recruitment repo (moves into the `sandiegolions` GitHub org after Australia Day) |
| Recruit contact details | Lions Recruitment Pool Google Sheet only, never in GitHub |
| Life members list | "History" Google Sheet, "Life Members" tab. After editing it, ask Claude to "update life members from the sheet". |
| Club shop (merch) | Printful store, linked from the nav "Shop" button and the Sponsors page |
| Donations | PayPal donate button, linked from the Sponsors page |
| Australia Day RSVP form | Separate Netlify page linked from `australia-day.html` (built in the recruitment repo) |

## Still to do

**Before switching the domain** (after the board finalizes the site content):

- [x] Switch both website forms (Contact page and homepage "Reach out") off Netlify Forms to a Google Apps Script receiver (`integrations/website-forms/`).
- [x] Deploy that script from the club Google account and put its URL in `js/forms.js`.
- [ ] Submit a test from each form on the test address, check the People tab row and alert email, then delete the test row.
- [ ] Check the domain's DNS and email settings on Squarespace.
- [ ] Add sandiegolions.com as a custom domain in Cloudflare and update DNS.
- [ ] Once the site loads on sandiegolions.com, cancel the Squarespace website plan (keep the domain registration).

**About page** (`about.html`, replaced the Board page; old Board links redirect):

- [ ] Replace the yellow FPO placeholders: club story, Metro league details, women's footy copy.
- [ ] Add 1–2 Nationals YouTube highlight links.
- [ ] Add championship years plus 2 celebration photos each for Division 1 and Division 4.
- [ ] Confirm the "Add to calendar" link on the Schedule training card.

**Account safety:**

- [ ] Turn on two-step login for the club Google, GitHub, Cloudflare and Claude accounts.
- [ ] Choose a shared password manager; give at least two board members access.
- [ ] JV accepts his GitHub invite.

**After Australia Day (Jan 23, 2027):**

- [ ] Give the club's Meta business account admin access to the Facebook page and Instagram.
- [ ] Rebuild the post checker in the club Zapier account; move Mailchimp, the Recruitment Pool sheet and the RSVP page to club accounts.
- [ ] Transfer the recruitment repo into the `sandiegolions` GitHub org.
- [ ] Write the social media outreach plan.
