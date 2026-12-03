# Global Tassels website: handoff guide

How to publish news, events and photos, send the weekly email, and connect social media.

This file is public (it lives in the website's public code repository). Don't add passwords, bank details or
personal information to it.

## Before you publish: the monthly limit

The website is hosted on Netlify's free plan, which gives **300 credits a month**. **Each publish costs 15**, and
visitor traffic uses credits too. That is fewer than 20 publishes a month. **If the credits run out, the site goes
offline until the next cycle.**

- **Every "Save" on text or page photos is one publish.** Make all your changes on a screen, then save once.
- Uploading photos to the photo library doesn't publish anything by itself. They go live with your next save.
- Gather the week's updates and publish them together.
- Check what's left in Netlify under the team's usage or billing page.
- If the team needs to publish often, budget for a paid Netlify plan.

## 1. One-time setup of the editing screen (website administrator)

The editing screen is [Pages CMS](https://pagescms.org). These steps follow its documentation and still need to be
tried with this site.

1. Go to [app.pagescms.org](https://app.pagescms.org) and sign in with the GitHub account that owns the website's
   repository.
2. When asked, install the Pages CMS GitHub App. Choose **Only select repositories** and pick `gt-react`.
3. Open `gt-react` (branch `main`). You should see **News**, **Events**, **Board and leadership**, **Page photos**
   and the photo library.
4. Open **Collaborators** and invite each editor by email. Editors don't need a GitHub account.

The free plan has no separate permission levels, so only invite people you trust to edit the whole site.

## 2. Publishing news, events and people (editors)

Sign in from the invitation email. After you save, allow a few minutes, then refresh the website to check it.

### Add a news item
1. Open **News** and add an item.
2. Fill in the headline, summary, category, the date as it should read (for example "January 2027") and the
   ordering date. The newest ordering date shows first; the top three also appear on the home page.
3. Add a photo if you have one, and describe it in a few words.
4. Save.

### Add an event
1. Open **Events** and add an item with the name, date, venue and details.
2. Save. Events drop off the site on their own after their date.

### Update the board or leadership
1. Open **Board and leadership**.
2. Edit the person. Keep the format **Role · Affiliation · State**, and always use the full name.
3. A person who appears in two lists only needs a headshot in one of them, if the name is typed the same way.
4. Save.

## 3. Adding photos (editors)

1. Open **Page photos**, find the page, and choose the photo spot.
2. Upload or select the photo. Fill in as many spots as you can.
3. Save once at the end.

News photos and headshots are added the same way, inside the news item or the person.

**Photo rules**

- JPG, PNG or WebP. iPhone "HEIC" photos need to be exported as JPG first.
- Wide banner photos: landscape, at least 1600 pixels wide, with faces near the middle. Edges get cropped, and text
  sits on the left.
- Headshots: square, at least 600 × 600.
- Student Leader and founder portraits: tall (4:5).
- Try to keep each file under 5 MB. The site shrinks photos automatically when it publishes.
- To replace a photo, upload it under a **new file name** and select it.
- **Get permission** from the people pictured, and from a parent or guardian for anyone under 18.
- **Uploaded originals are publicly visible** in the code repository, including any location data stored inside the
  file. Only upload photos that are fine to be public, and remove location data first (on a Mac: Preview > Tools >
  Show Inspector > GPS > Remove Location Info).

**Shot list**

| Where | What's needed |
|---|---|
| Page banners | One wide photo for each main page |
| Founder | Portrait of Dr. Ramos |
| Home | Mentoring session, campus life, partner reception, institute convening, community service day, gala |
| Our Ecosystem pages | Campus life, partner reception, institute convening, scholar on campus, donor reception, institute team |
| Our Impact | Current scholars, alumni mentorship, community service day |
| Give | Scholar on campus, leadership workshop, institute convening, sponsor recognition |
| Get Involved and Recruitment | Volunteers, mentor with a Student Leader, GT Runner, recruitment interviews |
| Each country | A banner, a tall photo of Student Leaders, and up to 12 gallery photos |
| Founder's Gala | Up to 12 photos from past galas |
| News | One photo per news item |
| Headshots | Everyone in **Board and leadership** without a photo |

## 4. The weekly email (Kit)

Emails are sent from [Kit](https://kit.com) using its **Broadcasts** feature, so there's no separate tool to build.
Menu names may differ slightly from what's written here.

### Before the first send
- Decide who sends. Kit's free plan allows **one user**, so use an organization-owned login and keep it in a shared
  password manager.
- Set the sender to a Global Tassels address, and verify the globaltassels.org sending domain once someone has
  access to the domain. Sending from a free address (such as Gmail) is more likely to land in spam.
- Replace the default mailing address in Kit's account settings with Global Tassels' postal address. It appears at
  the bottom of every email.

### Each week
1. In Kit, open **Broadcasts** and create a new one (or duplicate last week's).
2. Paste the layout below and replace everything in [brackets]. Delete sections you don't need.
3. Send a test to yourself. Click every link and read it on your phone.
4. Check the recipients, then schedule or send.

### Weekly layout

> **Subject:** Global Tassels weekly: [main story in a few words]
>
> **Preview text:** [One sentence that makes people open it]
>
> Dear Global Tassels family,
>
> [One or two sentences to open the week.]
>
> **This week's highlight**
> [Headline]
> [Two or three sentences.] [Read more: link]
>
> **Coming up**
> - [Date]: [Event], [place or link]
>
> **From our countries**
> [A short update or a Student Leader story.]
>
> **Get involved**
> [One request, for example volunteer, nominate or attend.]
> [Donate: link to the Give page]
>
> With gratitude,
> [Name], [Role]
> Global Tassels

Never remove the unsubscribe link, and only email people who signed up or agreed to hear from you.

## 5. Instagram and Facebook access

**Don't send or share passwords.**

Ask whoever manages the accounts to:

1. Add the website administrator to the Global Tassels business portfolio in
   [Meta Business Suite](https://business.facebook.com) (Settings > People), with access to the Instagram account
   and the Facebook Page.
2. Confirm the Instagram account is a **Business** or **Creator** account.
3. Join a short screen share to create the access token. If Instagram asks them to log in, they type the password
   themselves.

Then the website administrator:

1. Creates an app at [developers.facebook.com](https://developers.facebook.com) and generates a long-lived
   Instagram access token (Meta changes these screens often).
2. Adds it in GitHub: repository **Settings > Secrets and variables > Actions**, as `INSTAGRAM_ACCESS_TOKEN`. Never
   put it in a file, email or chat.
3. Runs **Sync Instagram photos** from the repository's **Actions** tab and checks the News & Events page.
4. Sets a reminder: the token expires after about 60 days and must be refreshed.

Instagram photos then update weekly. Each update that brings new photos is one publish (15 credits). Showing
**Facebook posts** on the site isn't built yet; the site links to the Facebook page.
