@apps/training/AGENTS.md

# Working on this project

Put project notes in this file, not in the `AGENTS.md` or `CLAUDE.md` files
inside `apps/`: `next dev` rewrites those and anything added there is lost.

## How the repository is laid out

This one repository holds two separate websites, each deployed on its own:

- `apps/training`: the training platform, live at
  https://training.itsnotgossip.org.
- `apps/web`: the new main It's Not Gossip website, replacing WordPress.
  It is **not live yet**: https://www.itsnotgossip.org is still WordPress until
  the switch-over. Until then, changes to `apps/web` don't affect the real site.
- `packages/`: code shared by both sites (empty for now).
- `supabase/`: the database both sites use.

Content for both sites is edited here through Claude Code; there is no
separate content management system.

## Editing the main website (`apps/web`)

Words live in Markdown files, so most edits never touch code:

- `apps/web/content/pages/`: About, Get Involved, Wall of Solidarity, Privacy
  Policy and the three Get Support guides. Text above `<!-- end intro -->`
  shows in the purple banner at the top; the rest is the page body.
  On About, each `###` heading (Our Story, Our Vision, Our Mission, Our
  Approach, Our Future Plans, Beyond the Salon, Join Us) has its own designed
  section, so keep those headings as they are; a new heading shows as plain
  text near the end of the page.
  On Get Involved, each `###` heading is one way to get involved, with its
  own section; `####` headings inside it become small cards, and
  a list made only of links becomes a row of buttons.
  `image` is the photo filling the right of that banner, with a curved edge
  (as on news posts); `image_position` (such as `"center 30%"`) picks which
  part of the photo stays in view. Use landscape photos in soft lilac and
  pink tones; the banner photos made for the site are
  `images/content/banner-*.jpg`. On the Get Support guides the photo is
  hidden on phones, so the 999 box stays near the top.
- `apps/web/content/support-services.md`: every support service listed on
  the Get Support guides (name, area, phone numbers, hours, website, tags).
  "I'm worried about myself" shows them all; the other guides list theirs
  under `services:` at the top of their file. The 999 box is the same on
  every guide and lives in `EmergencyPanel` in `src/components/Sections.tsx`.
- `apps/web/content/posts/`: news posts, one file each. The file name is the
  web address (`why-were-called-its-not-gossip.md` is
  `/why-were-called-its-not-gossip/`). To add a post, copy one, change the
  top section (title, date, categories, image, description, author) and the words.
  `author` is a team member's file name from `content/team/`, such as
  `rebecca-halford`; their photo, role and bio then show on the post.
  Start each post with its first sentence in bold (`**…**`) as a short
  intro line, after any content note.
- `apps/web/content/team/`: one file per team member on the About page.
  `role` shows under their name; `avatar` is a close-up photo used on posts
  they wrote (without one, their initials show instead). `short_bio` is the
  two short paragraphs in the pop-up on the About page (keep them about four
  lines each, so the pop-ups match); the full bio below the top section
  shows on their own team page. `image_position` picks which part of their
  photo stays in view, for photos where they aren't in the middle.
- `apps/web/content/wall-salons.md`: the salons on the Wall of Solidarity
  (name, what they do, logo in `public/images/wall/`, and optionally a town,
  link and quote). Only add a quote the salon actually sent. The Wall page's
  own words, including the "how to join" steps shown in the "Add your salon"
  pop-up, are in `content/pages/wall-of-solidarity.md`.
- `apps/web/content/pages/help.md`: the page salon sticker QR codes go to,
  `/help/` (the short address printed on stickers) and `/help/<area>/` (such
  as `/help/wirral/`, the same page with that area already chosen). It isn't in
  the menu and is hidden from search engines; its browser tab says only
  "It's Not Gossip". People choose where they are from a dropdown
  (`locations` in that file). To add an area sticker, add the location's id
  to `local_areas`. The "Change area" pop-up is `AreaPickerButton` in
  `src/components/AreaPicker.tsx` and can be used on other pages.
- `apps/web/src/lib/site.ts`: phone, email, donate link, menu (and its
  drop-downs), the statistics, the FAQs and the About page goals.
- `apps/web/public/images/`: pictures. Put new ones in `images/content/`.

The homepage words, and the "What best describes you?" boxes, are in
`apps/web/src/app/page.tsx` and `apps/web/src/components/PathwayTabs.tsx`.

The Training Hub's front page (what the training is, what you'll learn, how
it works) is `/training/` on the main site, in
`apps/web/src/app/training/page.tsx`. Signing up, logging in and the training
itself stay on training.itsnotgossip.org: "Start free training" buttons go to
its sign-up page (`trainingUrl` in `site.ts`). When the main site goes live,
set `MAIN_SITE_TRAINING_URL` to `https://www.itsnotgossip.org/training/` in
the training site's Vercel settings and redeploy it: its own front page then
goes straight to logging in (or the dashboard), and the login page links to
the main site's training page. Until then the training site is unchanged.

Keep existing web addresses working: they are linked from social media and
search results. If a page or post must be renamed or removed, add a redirect
in `apps/web/next.config.ts`.

The Quick exit button and the helpline bar appear on every page for safety.
Don't remove them.

## Who you are working with

Two people edit this project with Claude Code:

- **Sarah**, at It's Not Gossip, the charity that owns the project. She is not
  a developer. Explain what you are doing in plain English, without jargon,
  and keep it short. Don't show her code unless she asks to see it.
  Describe a change by what will look or behave differently on the site.
- **Graham**, at Limely, the agency that built it. He is a developer.

If you are not sure which of them you are working with, ask.

## At the start of every session

A start-up script (`.claude/hooks/session-start.sh`) has already run
`git pull` and reported the result, plus which preview servers are running,
at the top of the conversation. It also makes `npm` findable on Sarah's Mac,
where Node.js is installed in `~/.local/node`.

In your first reply, before anything else:

1. Say in one short line whether the latest changes came in ("You're up to
   date" or "I've brought in the latest changes"). If the pull failed, explain
   it plainly and stop; don't try to fix it by force.
2. Ask which preview she would like, using the question tool (clickable
   options), with these choices: "Main website", "Training hub", "Both",
   "Neither for now". Skip any that are already running and say they're
   already open.
3. Start what she picks in the background (`npm run dev:web` for the main
   website, `npm run dev` for the training hub), wait until it says it's
   ready, then give her the link: http://localhost:3002 for the main website,
   http://localhost:3000 for the training hub.

Do this even if her first message asks for something else; just keep it to
those lines, then carry on with her request. If you're working with Graham,
skip step 2 unless he asks.

## Before starting any change

Run `git pull` first. Both people push to `main`, so a stale copy leads to
conflicts. If the pull fails or reports a conflict, stop and explain it
plainly. Don't try to force anything through.

If the dev server isn't running, start it with `npm run dev` from the
repository root so the change can be checked at http://localhost:3000. For the
main website, use `npm run dev:web` and http://localhost:3002.

The secrets file `.env.local` belongs in `apps/training/`. If you find one in
the repository root instead (left from before the reorganisation), move it into
`apps/training/` and say you have done so.

## Putting changes live

Pushing to `main` puts a training change on the live site,
https://training.itsnotgossip.org, within a couple of minutes, through Vercel.
Nothing else is needed to deploy it. Each site only rebuilds when something in
its own folder (or `packages/`, or the root `package.json`/lockfile) changed.

Only push when the person has said they are happy with the change. Then:

1. Run `npm run build` (or `npm run build:web` for a main-website change). If
   it fails, do not push. Fix it, or explain the
   problem plainly.
2. Commit with a short, plain-English message that describes the change, for
   example "Reword the introduction to module one".
3. `git push`.
4. Tell them it will be live in a couple of minutes, and to refresh the live
   site to check.

Never force-push, rewrite history or delete branches.

## Rules for this codebase

- **The repository is public.** Never commit `.env.local`, passwords, API keys,
  or anyone's personal details such as names, emails or phone numbers of real
  users. Placeholder examples are fine.
- **Don't add, remove or reorder steps in an existing module without warning
  first.** Each user's saved progress (`current_step`) and quiz answers are
  stored by step position, so moving steps shifts or wipes them for people
  already part-way through. Changing the wording inside a step is safe. Say
  this clearly and get a yes before going ahead.
- Install packages into the app that needs them, for example
  `npm install some-package -w @itsnotgossip/training`, never at the root.
- Server-only secrets such as `IMPACT_PASSWORD` must never get a `NEXT_PUBLIC_`
  prefix, because that would put them in the browser.
- Don't change the database (`supabase/schema.sql`), login, or Vercel and DNS
  settings unless asked. If a request needs one of those, explain that and
  suggest checking with Graham.
- See `README.md` for where things live in the code and how deployment works.
