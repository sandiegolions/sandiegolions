# Casual Kicks: January 2027 posting plan

Casual Kicks run every Saturday, 10 AM – noon, at Bonita Cove (Mission Bay), from Sat Jan 9 through March. **No kicks on Sat Jan 23** (Australia Day).

The board schedules these posts in Meta Business Suite. Toast handles the email and checks the posts before they're scheduled.

## Schedule

| When (Pacific) | What | File | Where |
|---|---|---|---|
| Sat Jan 2, 12:00 PM | Launch Reel | `launch-reel-sat-jan02.mp4` | Facebook + Instagram feed (Reel), also shared to Stories |
| Wed Jan 6, 9:00 AM | "Want something sooner?" line in the RSVP email | — | Mailchimp (**Toast does this**) |
| Fri Jan 8, 6:30 PM | Weekly Story | `story-fri-jan08.mp4` | Facebook + Instagram Stories |
| Fri Jan 15, 6:30 PM | Weekly Story | `story-fri-jan15.mp4` | Facebook + Instagram Stories |
| Fri Jan 22 | **No kicks Story** (Australia Day "Tomorrow" Story is already scheduled) | — | — |
| Fri Jan 29, 6:30 PM | Weekly Story | `story-fri-jan29.mp4` | Facebook + Instagram Stories |
| Fridays in Feb and Mar, 6:30 PM | Weekly Story | make with `template/make_story.py` | Facebook + Instagram Stories |

Meta only schedules up to 29 days ahead. Schedule February's Stories from early January, and March's from early February.

## Launch Reel caption (Sat Jan 2)

Use the same caption on Facebook and Instagram:

> One week from today: Casual Kicks kick off 🏉 Every Saturday from Jan 9 through March, 10 AM to noon at Bonita Cove in Mission Bay. All levels welcome, no experience needed. Just bring water and running shoes and we'll show you the rest. (No kicks on Jan 23, as we'll all be at Australia Day.)
>
> #SanDiegoLions #footy #AussieRules #USAFL #SanDiego

## Weekly Stories

- No caption needed (Stories don't show one).
- Schedule the same video to both the Facebook page and Instagram.

## How to schedule in Meta Business Suite

**Reel (Jan 2):**
1. Open business.facebook.com → Create post (or Create reel), with both the Facebook page and @sandiegolions selected.
2. Upload `launch-reel-sat-jan02.mp4` and paste the caption.
3. Go through Next to the Share step, then pick **Schedule** (not "Share now") and set Sat Jan 2, 12:00 PM for both Facebook and Instagram.
4. Turn on sharing to Stories if Business Suite offers it.
5. Click **Schedule**, then check it shows in the Planner.

**Stories (each Friday):**
1. Business Suite → Create story, with both the Facebook page and @sandiegolions selected.
2. Upload that week's Story video.
3. Pick **Schedule**, set that Friday at 6:30 PM for both, and click **Schedule**.
4. Check both show in the Planner on the right day.

## Rules

- Nothing gets scheduled until Toast has seen the draft and said OK.
- Never click "Share now" or "Publish" unless you mean it to go live immediately.
- Headlines have no full stop. Times are written `10 AM – noon` or `10 AM – 12 PM`.
- After scheduling, tick the item off in the "San Diego Lions Outreach" tracker or tell Toast.

## Template (for Feb and Mar Stories)

`template/` holds the Story design, the photo, the kick clip and the club fonts. From a Claude Code session on this repo, run:

```
cd social/2027-01-casual-kicks/template
python3 make_story.py "Feb 6" ../story-fri-feb05.mp4
```

The date is the Saturday of the kicks; name the file after the Friday it posts.
