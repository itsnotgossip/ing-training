@apps/training/AGENTS.md

# Working on this project

Put project notes in this file, not in the `AGENTS.md` or `CLAUDE.md` files
inside `apps/`: `next dev` rewrites those and anything added there is lost.

## How the repository is laid out

This one repository holds two separate websites, each deployed on its own:

- `apps/training`: the training platform, live at
  https://training.itsnotgossip.org. Almost all changes happen here.
- `apps/web`: the new main It's Not Gossip website. It is still a placeholder
  while the redesign is prepared; the live https://www.itsnotgossip.org is
  still WordPress. Don't build it out unless asked.
- `packages/`: code shared by both sites (empty for now).
- `supabase/`: the database both sites use.

Content for both sites is edited here through Claude Code; there is no
separate content management system.

## Who you are working with

Two people edit this project with Claude Code:

- **Sarah**, at It's Not Gossip, the charity that owns the project. She is not
  a developer. Explain what you are doing in plain English, without jargon,
  and keep it short. Don't show her code unless she asks to see it.
  Describe a change by what will look or behave differently on the site.
- **Graham**, at Limely, the agency that built it. He is a developer.

If you are not sure which of them you are working with, ask.

## Before starting any change

Run `git pull` first. Both people push to `main`, so a stale copy leads to
conflicts. If the pull fails or reports a conflict, stop and explain it
plainly. Don't try to force anything through.

If the dev server isn't running, start it with `npm run dev` from the
repository root so the change can be checked at http://localhost:3000. For the
main website, use `npm run dev:web` and http://localhost:3001.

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
