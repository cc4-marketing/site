---
title: "Module 4: Find Your Best Clients, Then Go Get Them"
slug: module-4-growth-foundations
excerpt: "Three free Claude Code lessons for small businesses: find your ICP in client data, turn a revenue goal into a weekly plan, and fix the page clients land on."
author: tri-vo
cover: /blog/cover-module-4-growth-foundations.png
cover_alt: "A client table with one segment row highlighted, an arrow to a 13-week plan card, and an arrow to a landing page with its headline rewritten"
published_at: 2026-12-02T09:00:00Z
keywords: [claude code for small business, ideal customer profile, icp, marketing plan, landing page audit, growth foundations]
---

Most small businesses describe their ideal client from memory: "founders, growing, nice to work with." That's a wish, not a profile. The client list already knows who pays well, who stays, and who sends friends.

Module 4 of the free Claude Code for marketing course, Growth Foundations, is out. Three lessons, free like the rest, about two and a half hours in total. It covers the work that comes before any campaign: who to chase, how many of them you need, and whether your page is ready when they arrive.

This post walks through all three with the real outputs, so you can see what you get before you start.

## A new seat

In Modules 1 to 3 you work at Markit, an agency, running campaigns for a client called Planerio. Module 4 switches seats. Now you own the business, and every answer comes from your own records instead of a brief.

The case is Fernhill Bookkeeping, a six-person firm with 48 clients, 34 still active, and $21,600 in monthly revenue. Busy every week, broke at the end of every month. They take any client who calls. Fernhill is invented, so you can practice on it freely, then run the same steps on your own data.

All three lessons run in one project folder:

```text
fernhill/
├── CLAUDE.md                      points every agent at icp.md
├── icp.md                         4.1: who your best client is, with proof
├── plan.md                        4.2: 13 weeks of goal math and weekly work
├── homepage-v2.md                 4.3: the new copy, in clients' own words
├── fernhill-landing.html          4.3: the new page as one file
└── .claude/commands/
    ├── icp-score.md               4.1: scores any new lead out of 100
    └── weekly-review.md           4.2: checks a week against the plan
```

The file you make in 4.1 is read by 4.2, and both feed 4.3. By the end, any agent you open in that folder writes for the same client, with the same numbers.

## 4.1 Find your ICP in your own client data

![A silhouette panning for gold in a stream, the pan full of grey business icons with a few gold shopping bags shining among them](/blog/m4-illus-panning-clients.jpg)

You start with two files: the client list (48 rows: segment, fee, hours, tenure, status, referrals) and notes from seven client calls. The first prompt asks for a profile by segment, and it includes one line that matters more than the rest:

```text
Compute everything with code, do not estimate.
```

Without it, a model may eyeball a CSV and round in its own favor. With it, Claude writes a short script, runs it, and hands back a table you can check:

![Claude Code terminal showing the segment table: e-commerce brands highlighted at $155 an hour and 9% churn, restaurants and construction at 50% churn, with three findings below](/blog/m4-mock-segment-table.jpg)

The table changes the conversation fast. Restaurants and construction firms take 44% of Fernhill's active hours and bring in 26% of the revenue, and half of each group has already left. E-commerce brands bring in 44% of revenue on 27% of the hours, pay three times the restaurant rate, and gave 13 of the 26 referrals.

Numbers tell you who. Call notes tell you how to talk to them. The second prompt pulls the best clients' exact words, each with its call ID: "I need my numbers ready before the Monday ad meeting." "It's knowing my real margin per product every month." When no client said something outright, the run says so instead of inventing a quote.

Then comes a step with no prompt at all. Three calls belong to the owner, because they decide who you turn away: how narrow the ideal client is, what to do with loyal but small clients, and who you stop taking on. The lesson makes you write those answers down before Claude writes anything.

You leave with `icp.md`, one line in `CLAUDE.md` that points every future agent at it, and your first slash command. `/icp-score` reads a one-line lead description and scores it out of 100. A Shopify candle brand found through a partner scores 85, and the command still flags a risk: "before tax season" might mean a one-time cleanup, which `icp.md` lists as a disqualifier. A restaurant that wants the cheapest price scores 0 and gets a polite referral elsewhere, in seconds instead of a month of unpaid hours.

[Start lesson 4.1](https://cc4.marketing/modules/4/icp-from-client-data/) (45 min)

## 4.2 Turn one revenue goal into a weekly plan

![A silhouette on a riverbank looking at a line of stepping stones toward a gold flag on the far bank, with the last stone missing](/blog/m4-illus-stepping-stones-goal.jpg)

"Grow revenue" is not a plan. Neither is a list of 20 marketing ideas. Fernhill's owner, Maya, wants $6,000 more a month from e-commerce clients in 13 weeks. She has 4 hours a week, her senior bookkeeper Dev has 3, and the team can onboard at most 2 new clients a month.

Claude works the goal backwards from 159 past leads. The average e-commerce client pays $962, so the goal needs 7 clients. The onboarding cap allows 6 by the deadline. The plan is $229 short before any marketing starts. That turns a vague worry into one pricing decision: can new clients pay $1,000 or more? Three of the 11 past wins already did.

The lead log also shows where good clients actually come from. Referrals won 9 of 21 e-commerce leads. Partners won 2 of 4. Search brought 18 and won none. LinkedIn brought 12 and won none. So the plan keeps the two channels that work, fits them into 7 hours with a named owner for every task, and lists what to stop.

![plan.md open in an editor: the goal math on the left ending in $229 short at the cap, a four-row weekly scoreboard on the right, the hours cap for Maya and Dev, and a stop list](/blog/m4-mock-plan-scoreboard.jpg)

The part that runs the week is the scoreboard. It counts leading numbers, things you control this week, instead of revenue, which shows up a month later. And where the data runs out, `plan.md` says "unknown" instead of guessing: how many referral asks turn into leads (Fernhill has never asked), how long a lead takes to sign, who does the onboarding hours.

The lesson ends with `/weekly-review`, a 15-minute Friday check. You give it a short log of the week and it compares that against the plan:

![Claude Code terminal showing the week 1 review: asks sent and leads on track, discovery calls marked not logged because the log said booked, a warning that Dev went 1 hour over the cap, three changes for next week, and one question](/blog/m4-mock-weekly-review.jpg)

Look at what it refused to do. The log said a call was "booked", the scoreboard counts calls "held", so it wrote "not logged" instead of counting it. It saw Dev go an hour over his cap and kept every change for next week inside the limit. A review that flatters you every Friday is worse than none.

[Start lesson 4.2](https://cc4.marketing/modules/4/revenue-goal-to-weekly-plan/) (50 min)

## 4.3 Fix the page your best clients land on

![A silhouette fishing from a dock, a crowd of grey fish swarming a big generic lure while one gold fish with a shopping bag pattern swims away](/blog/m4-illus-wrong-fish-bait.jpg)

The plan sends referred founders to the website. Here's what they find:

![Fernhill's old homepage in a browser: the headline Bookkeeping Made Simple, a subhead about small businesses of all sizes, a Contact Us button, and a services list that includes restaurant and construction accounting, with three sticky notes explaining what is wrong](/blog/m4-mock-old-homepage.jpg)

Last month the page got 1,140 visits and 6 requests. Five of the six came from the exact clients `icp.md` says to turn away, and 71% of visitors never scrolled past Services. The page answers the search "cheap bookkeeping" very well. It says nothing to a founder who sells on Shopify.

The lesson runs four steps. First, an audit: each section of the page is checked against `icp.md` and the traffic numbers, with a verdict to fix, keep or cut. Second, a rewrite in the clients' own words, with three rules in the prompt:

```text
- Client quotes come word for word from the call notes, with the call ID.
- No claim we cannot back. If a number would help but we do not have it,
  write [NEED: ...] instead of inventing it.
- Do not use: simple, reliable, affordable, all sizes, all industries.
```

The new headline came straight from a call: "Know your real margin per product, every month." And the run left 11 `[NEED]` markers, each a question only Fernhill can answer, like what day the books close or what they do on sales tax. A page full of honest gaps beats a page full of confident guesses, because every guess on a homepage is a promise someone will hold you to.

Third, Claude builds the copy as a single HTML file: no build step, nothing to install, ready to open on a phone or hand to whoever runs the site. This is the real file from the lesson's run, unedited:

![The rebuilt Fernhill page: the headline Know your real margin per product every month, one green button, a client quote, and yellow NEED markers in the service list](/lessons/4-3-page/fernhill-landing-v2-top.jpg)

The yellow boxes are the `[NEED]` markers. Nobody can miss them, and the page can't go live until they're gone.

Fourth, a review as the ideal client: a 12-person Shopify brand owner, reading on a phone between ad meetings. It lists the five lines most likely to make them leave, and it doesn't edit anything, so you decide line by line. One of those lines is the kind you never see in your own copy. "We've kept the books for 11 e-commerce brands. 1 of them has left." True, and fine to the person who wrote it. To a founder skimming on a phone, "has left" is what sticks. The suggested fix says the same fact the other way round: "10 of the 11 e-commerce brands we've taken on are still with us."

You finish with one number to compare four weeks after launch, so you know whether the new page worked.

[Start lesson 4.3](https://cc4.marketing/modules/4/fix-the-page-they-land-on/) (55 min)

## It shows the slips too

Every output in these lessons comes from a real Claude Code run on the practice files, and the lessons leave the mistakes in. In 4.2, Claude flags that onboarding 7 clients would take 12 times the growth hours. That flag is wrong: onboarding is delivery work, and the capacity note keeps it separate. In the same lesson it counts 6 ad leads from restaurants and construction when the file has 7. The lesson shows the one-line check that catches it.

That's the habit I want the module to teach. Claude does the counting and the drafting. You read every flag, spot-check two numbers, and make the calls that decide what the business does.

## What's in each lesson

Each lesson follows the same four stages, shown in a rail that stays on screen as you read: Brief, Run, Artifact, Ship. There's a case file with the numbers, copyable prompts, previews of the real output, a file tree of what you'll have at the end, and a checklist before you call it done. Practice data downloads with one click. Lessons, prompts, and data are all free.

For each Module 4 lesson there's also an optional done-for-you pack with the finished templates and tested slash commands. Checkout isn't open yet. The lesson page takes your email if you want to know when it is.

## Questions people ask about Module 4

### What is Module 4 of the CC4.Marketing course?

Module 4, Growth Foundations, is three free lessons that use Claude Code to do the growth basics for a small business: find your ideal client profile (ICP) in your own client data, turn one revenue goal into a 13-week weekly plan, and fix the homepage those clients land on. It takes about two and a half hours in total.

### How does Claude Code find an ideal customer profile?

It reads your client list and call notes. With the prompt line "Compute everything with code, do not estimate", Claude writes and runs a short script that groups clients by segment and compares fee, hours, rate, churn and referrals. The call notes give the best clients' exact words, and you make the three owner decisions before `icp.md` is written.

### How do you turn a revenue goal into a weekly plan?

Work the goal backwards from past leads: average client value gives the number of clients needed, the onboarding cap shows whether that fits the deadline, and the lead log shows which channels actually win clients. Lesson 4.2 turns that into `plan.md` with a weekly scoreboard of leading numbers and a 15-minute `/weekly-review` command for Fridays.

### Do I need my own data to take Module 4?

No. Every lesson uses Fernhill Bookkeeping, an invented six-person firm, with practice data you download in one click. Once you've run the steps on Fernhill, run them again on your own client list.

### Is Module 4 free?

Yes. Lessons, prompts and practice data are free. Each lesson also has an optional done-for-you pack with finished templates and slash commands, and checkout for those isn't open yet.

## Try it on your own list

Start with 4.1. Export your client list from your CRM or invoicing tool, remove names and emails (Claude doesn't need them to find patterns), and ask for the segment table. Then look at which row takes the most hours and which one pays for them.

If those are different rows, the rest of the module is for you.
