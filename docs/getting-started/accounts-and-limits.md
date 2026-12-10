---
sidebar_position: 6
---

# Accounts and Limits

A free account lets you create as many projects as you like, build and publish them, and invite a collaborator. A subscription raises the limits, adds a few extras, and helps fund PreTeXt.Plus. Full-time students can get most of the same benefits [at no cost](#student-benefits).

## Creating an account

Choose **Account ▸ Create Account** in the site header, enter your name, email address, and a password, and click **Register and log in**.

PreTeXt.Plus then emails you a link: open it and click **Confirm my email**. Until you do, a banner reminds you. Confirm within three days to keep access to your account; an account that is never confirmed and has no projects is deleted after 7 days. You also need a confirmed address to subscribe or claim student benefits.

## Quotas

| | Free | Subscribed |
|---|---|---|
| Projects | Unlimited | Unlimited |
| [Outputs](/building/outputs/) per project | 3 | 12 |
| [Collaborators](/editor/collaborators/) per project | 1 | Unlimited |
| [Images](/editor/assets/) (assets), across all your projects | 100 | Unlimited |
| Builds running at once | 1 | 5 |
| One-click **Build all** / **Rebuild changed outputs** | — | ✓ |
| Invite several collaborators at once | — | ✓ |
| [Automatic backups](/getting-started/managing-projects/#automatic-backups) | — | ✓ |
| Custom site logo in [Build settings](/building/build-settings/) | — | ✓ |
| [Public profile](#your-public-profile) visible to everyone | — | ✓ |
| Unlisted or Public [collections](/getting-started/managing-projects/#collections) | — | ✓ |

[Student benefits](#student-benefits) include everything in the Subscribed column, except that images are limited to 200.

Two notes on how these are applied:

- **A project's limits follow its owner's plan**, not yours. On a project shared with you, the owner's subscription decides how many outputs and collaborators it may have, whether **Build all** is offered, and whether it is backed up — subscribing yourself will not change someone else's project.
- **Limits apply when adding, not retroactively.** If a subscription lapses, existing outputs, collaborators, and images are kept; you simply cannot add more until you are back under the limit.

## Build limits

Builds run on a shared build server, so they are bounded:

- A free account can have **1 build running at a time**; a subscription allows **5**. Start more and the extras wait their turn — the output shows **Queued** — and begin automatically as earlier builds finish.
- At most **20 build requests per hour**.

**Cancel** on a running or queued build stops it and frees its slot immediately.

## Subscribing

Open **Account ▸ Manage Subscriptions** and choose a plan from **New subscription plan**. Plans are priced per seat and paid by card or, where offered, by invoice; some plans include a free trial for new subscribers. Confirm your email address before subscribing.

A plan with several seats can cover colleagues: open the plan and enter their email addresses. **Request a demo** on the same page puts you in touch with the team.

## Student benefits

Full-time students can get subscriber benefits for a year at no cost, with no payment method. On **Account ▸ Manage Subscriptions**, click **Claim student benefits** (or go to [pretext.plus/students](https://pretext.plus/students)). Enter your full name and your school's name, confirm that your account's email address is your school email and that you are a full-time student actively enrolled in classes, and click **Claim student benefits**. The benefits start right away.

When the year is up, you can fill in the form again to renew, as long as you are still studying. You can subscribe at any time as well, which lifts the image limit.

## Account settings

**Account ▸ Settings** holds your name, username, and subscription-renewal reminder emails, plus your default [Build settings](/building/build-settings/) for every project you own.

## Your public profile

Set a **username** in your settings to get a profile page at `pretext.plus/@yourname`, reached from **Account ▸ Public Profile**. It lists your **Public** [collections](/getting-started/managing-projects/#collections) and your **Public** projects, each project with its description, links to its published outputs, and a **View source** link.

A profile is visible to everyone only while you have a subscription or student benefits; until then, only you can see it. What each visibility setting means is covered in [Project visibility](/building/publishing/#project-visibility).

## Deleting your account

**Delete account…** at the bottom of **Account ▸ Settings** lists what will be deleted. Tick the box to confirm, enter your password, and click **Delete my account**.

Your account closes at once, and your published outputs, public profile, and shared source pages go offline. For 7 days you can still log in and click **Reactivate my account** to get everything back. After that, your account and every project you own are deleted permanently — including projects you share with collaborators, so [make one of them the owner](/editor/collaborators/#transferring-ownership) first to keep a project going — and you are removed from projects other people shared with you.

If you have a subscription that will renew, cancel it on **Account ▸ Manage Subscriptions** before deleting your account.

## Browser support

PreTeXt.Plus works best in an up-to-date Chromium-based browser (Google Chrome, Microsoft Edge). The live preview relies on WebAssembly JSPI, which Chromium ships and some other browsers do not. Elsewhere the preview is built on the server instead: slower, refreshed only when you ask, and without two-way sync. Editing itself works in any modern browser.
