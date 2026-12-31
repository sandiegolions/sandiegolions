# Website forms → Recruitment Pool + club email

Both website forms (Contact page and homepage "Reach out") send to a Google Apps Script web app. `js/forms.js` holds its address in `ENDPOINT`.

## What happens when someone fills in a form

1. They're matched on the **People** tab of the Lions Recruitment Pool sheet by email or phone.
   - **New person:** a row is added (Source "Website form", Relationship "Prospect", or "Sponsor prospect" if they picked Sponsoring the Lions), tagged `website-enquiry`, Next step "Reply to website enquiry". Their interest and message go in "Why they are a fit".
   - **Already there:** no duplicate row. They get the tag, "Last seen" is updated and the message is added to Notes (if that column exists).
   - "Email OK" / "Text OK" stay **No** for new people. The form doesn't ask about newsletters, so we only reply to their enquiry.
2. **Team alert:** SanDiegoLionsAFC@gmail.com gets "New website enquiry: <name>" with their details, whether they're new to the Recruitment Pool, the running total and a link to their row. Hitting Reply answers the person directly. Optional CC addresses go in Apps Script **Script Properties** as `NOTIFY_CC` (comma-separated), never in this repo.

It's a separate Apps Script project from the Australia Day RSVP, so the RSVP keeps working untouched.

## Setup (once, signed in to the club Google account)

1. Go to script.google.com → **New project**. Name it "Lions website forms".
2. Delete what's there, paste in `Code.gs`, and put the Recruitment Pool sheet ID in `SHEET_ID` (the long code in the sheet's address between `/d/` and `/edit`). Save. The ID only goes in the editor, never in GitHub.
3. Pick `testEnquiry` from the function menu and press **Run**. Approve the permissions. A fake row (test@example.com) appears on People and an alert email arrives. Delete the row.
4. **Deploy → New deployment → Web app.** Execute as: *Me*. Who has access: *Anyone*. Deploy and copy the Web app URL.
5. Paste the URL into `ENDPOINT` in `js/forms.js` and push. Submit one test from your phone, then delete that row.

Changing the script later: edit, save, then **Deploy → Manage deployments → Edit → Version: New version → Deploy**. The URL stays the same.
