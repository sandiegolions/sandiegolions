# San Diego Lions brand system

The brand guide for the San Diego Lions AFC: the website, the recruitment tool, Instagram and Facebook, Mailchimp email, flyers, signage and sponsor material. People and AI tools making anything for the club follow it.

The look is Toast's club design, the one sandiegolions.com already uses. The voice, the recruit archetype and the message ladder are the recruitment messaging. Decision 009 records how the two were combined.

## How this folder is organized

| File | What it is |
|---|---|
| `README.md` | This brand book. Read it first. |
| `1-website.md` … `6-sponsors.md` | One guide per channel: website, social, email, flyers, signage, sponsors. |
| `DESIGN.md` | The short website editing guide, the same file that lives in the club website repo. |
| `tokens.json` / `tokens.css` | Colours, type, spacing, corners and shadow. The single source of truth. |
| `components.css` | Shared CSS for buttons, panels, cards, photo frames, schedule cards and funnel badges. |
| `COMPONENTS.md` | Class names and copy-paste markup for each component in `components.css`. |
| `starter.html` | A blank Lions page with everything wired up. Copy it to start anything new built in HTML. |
| `components/<Name>/` | Each template's rules (`README.md`) and a live example (`preview.html`; open it in a browser). |
| `assets/Logos`, `assets/Photos` | The approved logos and club photos. |

## Club facts

Use these exactly. Anything not listed here comes from the club, never from a guess.

- **Training, in season:** Tuesdays & Thursdays at Nobel Athletic Area. Arrive 5:30, start 5:50 PM.
- **Training, pre-season:** Saturdays at Bonita Cove (Mission Bay), [TIME].
- **Season:** April to mid-October, ending with the Nationals tournament.
- **Founded:** 1997. USAFL premierships 2001, 2006, 2015, 2019.
- **Club email:** SanDiegoLionsAFC@gmail.com.
- **Status:** a 501(c)3 nonprofit. Say so on sponsor and donation material.

## Rules for anyone using this guide (people and AI)

1. Read this page first, then the section for the thing you're making.
2. Use colour, type, spacing and radius tokens by name (`maroon-600`, `section`, `sp-5`, `r-module`). Never introduce a new colour, font or radius.
3. Use real club photos only. No stock photos, no AI-generated images, no illustrations of people.
4. Never invent facts. Dates, scores, opponents, prices, names and quotes come from the club. When something is unknown, write a visible placeholder in square brackets, such as `[OPPONENT]` or `[DATE]`, and say so. Never publish a placeholder.
5. Know which rung of the message ladder the piece is on, and ask only for the next step up.
6. Every section, post, email and flyer ends with a next action: join, come to training, see the schedule, RSVP, donate.
7. The social side of the club gets as much visual weight as the sport. Don't make a piece that's all footy or all party unless it's about one event.
8. Check phones. Every web change is checked at 390px wide and on a 13-inch laptop (about 1440×810 and 1280×720 visible).
9. When in doubt, copy an existing piece in this guide rather than designing something new.

## Who we're talking to

**The archetype: fitness people who want a team.** They already train: gym, run club, CrossFit, F45, surf. They're fit, social, and a little bored. What's missing is competition, a reason to show up that isn't a class schedule, and people who notice when they don't. Most have never seen footy. They don't need to be sold on exercise; they need to be shown a better use for the fitness they already have.

What they care about, in order: is it a good workout, will I look stupid, will I like the people, how much of my week does it take.

## Voice

Upbeat, positive, slightly Australian, and open to everyone. The Lions are a social club first, with a record to back it up. We sound like the mate who's genuinely stoked you came along, a teammate inviting a mate, never a league office and never corporate.

- **Upbeat and positive.** Lead with what's good: the game, the people, the fun. No guilt, no pressure, no "last chance".
- **A splash of Aussie, not a costume.** "G'day", "mate", "legend", "footy", "arvo", "stoked", "no worries", "onya". One or two per message. When the slang isn't everyday American English, put the plain meaning in brackets right after it: "a few cold ones (drinks)", "Sunday arvo (afternoon)", "sunnies (sunglasses)". Americans find it endearing, and nobody gets lost. "Mate", "G'day" and "footy" (once explained) need no brackets. See decision 010.
- **Inclusive by default.** Everyone's welcome: any gender, background, fitness level or experience. Say "legends", "mates", "team" or "everyone", never "lads" or "boys". "No experience needed" goes in every invite.
- **Sport first, club second.** Nobody joins a club for a sport they've never seen. Earn curiosity before asking for anything.
- **Talk fitness in their language.** Intervals, conditioning, engine, "the best workout you'll ever not count." Not "athletic development".
- **Show, don't list.** A 6-second clip of a high mark beats a paragraph of rules.
- **Say "footy" freely** and explain it once: *"Like soccer if you could use your hands. Like rugby with no game line."*
- **Kill the fear of looking stupid early.** *"Nobody here grew up playing this either."*
- **Cheeky, friendly humour** that includes everyone: *"Est. good times, '97"*, *"Come for the footy. Stay for everything else."*

### How we say hello

The greeting sets the tone, and it changes with how well we know someone.

| Who | Greeting | Use for |
|---|---|---|
| The club, internally | **"G'day legends"** | Team chats, training updates, committee notes, newsletters to members |
| One person we know | **"Hello mate!"** | Personal texts and DMs to players, recruits who've been to a session, sponsors we know |
| Someone new (cold outreach) | **"Hey there, athlete!"** | First message to a stranger: DMs, comments, emails, flyers |

**Cold outreach template.** Introduce yourself by name, say G'day, and make one easy, low-pressure ask:

> Hey there, athlete! Haha mate, I'm [your name] from the San Diego Lions Aussie Rules Football Club and wanted to say G'day. Would you be keen to try out a new-to-you, organised team sport? No experience needed, everyone's welcome.

Shorter version for comments and DMs:

> Hey there, athlete! I'm [your name] from the San Diego Lions, the local Aussie Rules footy club. Keen to try something new? No experience needed. Come have a kick with us!

Rules for cold messages: a real name, never "the club"; one question, not three; always "no experience needed"; and if they say no, a cheerful "No worries, mate, onya!" and leave it.

### Copy rules

- Write short sentences in the active voice. Verbs first on buttons.
- Say "footy", "the club", "the Lions", "training", "socials", "first bounce", "Nationals".
- Headlines are short statements with no full stop or other end punctuation ("Nobody gets here alone"). One accent word may be maroon. Australia Day 2027 posts keep their full stops; everything after drops them.
- Headlines are set in Anton and display uppercase. Write them in sentence case in the source and let the style uppercase them. Body copy and buttons are sentence case in the source too; button styling uppercases them.
- Scores use the AFL format: goals.behinds (total), for example `8.6 (54)`.
- Times are written `5:50 PM`, ranges with a spaced en dash (`6 – 8 PM`), days `Tuesdays & Thursdays`, dates `Sat, Apr 12`.
- No emoji on the website, in email headlines, on flyers or on signage. Social captions and DMs may use up to two.
- Hashtags (three to five): `#SanDiegoLions #footy #AussieRules #USAFL #SanDiego`.

## The message ladder

Every piece of club messaging sits on one rung. Know which rung you're on, and only ask for the next step up. A cold audience gets rung 1, never rung 6. The full ladder, with channel rules and before-and-after examples, is in `messaging/MESSAGING.md`.

| Rung | Job | They should think | Sample lines |
|---|---|---|---|
| 1. Hook | Stop the scroll with the pro game | "What is that?" | *"Australia's biggest sport. You've never seen it."* |
| 2. Explain | Footy in 30 seconds | "Oh, I get it." | *"Kick it, catch it, run. No offside. No pads. Four quarters."* |
| 3. Here, at our level | Make it real and local | "People actually play this here?" | *"Game day in San Diego, not Melbourne."* |
| 4. Why play | Sell the workout and the competition | "That's better than my gym." | *"Already fit? Put it to work."* |
| 5. Belonging | Show the club | "I want to be part of that." | *"Social club first. Everything else follows."* |
| 6. Ask | One clear next step | "I'll go this week." | *"Come to one training. Bring boots and a mate."* |

## Colour

White carries the layout. Maroon is the club colour. Charcoal and yellow are accents. Navy exists only inside the logo artwork.

| Share | Token | Role |
|---|---|---|
| ~60% | `white` | Page and card backgrounds |
| ~25% | `maroon-600`, `maroon-700` | Rounded panels, eyebrows, headline accent words, maroon buttons |
| ~10% | `charcoal` | Footer, header rule, dark cards, text on yellow |
| ~5% | `yellow-500` | Primary buttons, short rules, badges |
| logo only | `navy-crest` | Inside the crest and lion lockup, nowhere else |

Pairs that pass for text:

- `ink` or `ink-soft` on `white`
- `maroon-600` on `white` (eyebrows, accent words, links)
- `white` or `maroon-100` on `maroon-600` and `maroon-700`
- `yellow-500` on `maroon-700`, `maroon-600` or `charcoal` (eyebrows, badges)
- `charcoal` on `yellow-500` (yellow buttons, badges)
- `white` on `charcoal`

Never:

- yellow text on white (1.7:1)
- tan, cream or gold section backgrounds (the club rejected these)
- gradients, glows or drop shadows, except `shadow-frame` on photo frames
- navy anywhere outside the logo artwork
- other hues

The website has a dark theme that follows the visitor's phone setting. Social, email and print always use the light values.

## Typography

| Face | Family token | Use |
|---|---|---|
| Anton | `display` | Headlines, big numbers, card titles. Always uppercase. |
| Work Sans | `body` | Everything else: paragraphs, labels, buttons, nav |
| Permanent Marker | `marker` | Handwritten accent, at most two per page or piece |

- All three are free Google Fonts. In Canva, use the same three families.
- Headings get `text-wrap: balance`. Keep paragraphs under about 65 characters wide.
- Every section heading has an `eyebrow` above it and a short yellow rule (64×5px) under it or under the intro.
- Permanent Marker is for things like a tilted badge ("Est. good times, '97") or a one-line aside ("No experience needed!"). Never a headline, never a paragraph, never the only place a fact appears, never more than two per piece.
- The type scale is in `tokens.json`. On phones, the hero drops to about 38px and section headings to 32px.

## Logos

Three marks are approved. Find them in `assets/Logos`.

- **Lion lockup** (`clean-logo.png`): the everyday logo. Gold lion with "SAN DIEGO LIONS" and "AUSTRALIAN FOOTBALL CLUB". Use it in the site header, footer (knocked out to white), social templates and flyers.
- **Crest** (`crest-logo.png`): the formal shield. Use it for anniversaries, awards, life-member material, the sponsor deck cover and printed signage. It's the only place navy appears.
- **Script wordmark** (`script-wordmark.png`): retro maroon script with yellow speed lines. Use it for merch-style and social-event graphics only, never as the main logo.

Rules:

- Clear space around any logo is at least a quarter of its height.
- Minimum size is 32px tall on screen and 0.6 in tall in print. The crest's small text needs at least 72px or 1 in.
- Place logos on white, or knocked out to all-white on maroon or charcoal. Never on a busy part of a photo.
- Never recolour, stretch, rotate, outline, add effects to or redraw a logo. Never set "San Diego Lions" in a font and present it as the logo.
- We only have PNG versions. Large-format print (tents, banners) needs vector files (SVG, AI, PDF or EPS). Ask the board for the original artwork before ordering anything bigger than a flyer.

## Photography

- Use real club photos only: the approved set in `assets/Photos`, plus the club Google Drive, the club Canva and Nationals galleries.
- Choose action, huddles, team lines and socials: people together, in kit or in costume. Faces and jerseys beat empty fields.
- Every photo on the website and in social or print layouts sits in a **white frame**: 10–12px of white, `r-frame` corners, `r-photo` inside, `shadow-frame`, tilted 1.2–1.4°. On phones and in email, the tilt comes off.
- Default crop is 4:3. Use 1:1 for small photos and 4:5 for social.
- Don't use filters, duotones or colour overlays. Text never sits directly on a photo; put it on a panel next to or over a solid block.
- Ask the people pictured before using a photo somewhere new.
- Toast decides which club photos are OK to use, including photos with kids. Never name a child.
- Sponsor logos showing on jerseys are fine and welcome.

## Shape, space and layout

- **Squared versus rounded is our signature.** Buttons, chips, tags and fields are square (`r-btn`, 2px). Panels and cards are rounded (`r-card` 16px, `r-module` 24px). Don't round a button or square a panel.
- Big coloured panels (`maroon-600`, `maroon-700`, `charcoal`) are rounded and inset from the page edge by 12–32px. They're never full-bleed bands.
- Spacing comes from the scale: `sp-2` 8, `sp-3` 16, `sp-4` 24, `sp-5` 32, `sp-6` 48, `sp-7` 64, `sp-8` 96. Website sections use 56–88px of vertical padding.
- Lay out with a two-column split: text one side, framed photo the other. On phones it stacks.
- Cards in a row share the same padding, baseline and height. Use three to a row on desktop and one on phones.
- Use one primary button (yellow) per section. A second action is a ghost button (maroon outline) or a text link with a yellow underline.

## Recruitment funnel stages

The recruitment tool shows each player's stage as a square tag (`r-btn`), Work Sans 800, uppercase, always with the word, never colour alone. See Badge in `COMPONENTS.md`.

| Stage | Tag |
|---|---|
| Lead | `charcoal` fill, `yellow-500` text |
| First session | `yellow-500` fill, `charcoal` text |
| Regular | `maroon-600` fill, white text |
| Travel squad | 2px `maroon-600` outline, `maroon-600` text |
| Lapsed | 2px dashed `ink-soft` outline, `ink-soft` text |
| Injured | 2px `charcoal` outline, `charcoal` text |

Add a stage to this table before inventing a style for it. The stages follow `lifecycle/LIFECYCLE.md`.

## Iconography

We barely use icons. The website uses three thin-stroke inline icons: menu, close and camera, the last only for photo placeholders. Graphics, flyers and signage use no icons, no emoji and no clip art. If you need to show a thing, use a photo or a word.

## Accessibility

- Text meets 4.5:1 contrast. Large Anton headlines meet at least 3:1.
- Buttons and links are at least 44px tall on phones and have a visible focus outline in yellow or maroon.
- Every photo has alt text that says what's happening, without naming people.
- Never rely on colour alone. Schedule tags and funnel badges carry a word as well as a colour.

## Where things live

- **Website code:** the club website repo on GitHub, hosted on Netlify (Toast manages it). Colours are in `css/tokens.css` there. AI editing rules are in `DESIGN.md`, copied here.
- **Photos:** `assets/Photos` here, plus the club Google Drive (Lions Photos, Lions raw content folders) and club Canva.
- **Templates:** each `components/<Name>/preview.html`. Rebuild them in Canva using the same tokens.

Claude uses this folder through the `lions-design-system` toolbox skill whenever anyone makes something.
