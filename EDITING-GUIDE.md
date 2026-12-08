# Making changes to the websites

This guide is for Sarah. It covers how to change the It's Not Gossip websites
yourself using Claude Code in VS Code. You describe the change in plain
English, Claude makes it, you check it on your own Mac, and then Claude saves
it to GitHub.

The project holds two websites:

- **The training site**, live at https://training.itsnotgossip.org. Changes
  you save go live within a couple of minutes.
- **The new main website**, which will replace the current WordPress site.
  It isn't live yet, so you can change it as much as you like and nobody
  else will see it. www.itsnotgossip.org stays on WordPress until Graham
  switches it over.

You set this up once. After that, each change takes a few minutes.

---

## One-off setup (about 30 minutes)

It's easiest to do this on a call with Graham.

### 1. Install the tools

1. **VS Code**: download it from [code.visualstudio.com](https://code.visualstudio.com)
   and drag it into Applications.
2. **Node.js**: download the **LTS** version from [nodejs.org](https://nodejs.org)
   and run the installer.
3. **Git**: open the Terminal app, type `git --version` and press Enter. If it
   offers to install developer tools, say yes. If it prints a version number,
   Git is already installed.
4. **Claude Code**: in VS Code, open **Extensions** (the four-squares icon on
   the left), search for **Claude Code**, and install it. Sign in with your
   Claude account when it asks. You need a Claude Pro or Max subscription.

### 2. Get the project

1. In VS Code, open the Command Palette (**Cmd + Shift + P**) and choose
   **Git: Clone**.
2. Choose **Clone from GitHub** and sign in to GitHub when asked. This also
   saves your GitHub login so changes can be sent up later.
3. Pick **itsnotgossip/ing-training**, choose a folder to keep it in (such as
   Documents), and click **Open** when it asks.

### 3. Add the secrets file

The site needs a small file called `.env.local` that holds the Supabase
connection details and passwords. It isn't stored on GitHub, because the
code there is public.

Graham will send you this file securely. Put it in the `apps/training`
folder inside the project. The name starts with a dot, so Finder hides it. That's
normal.

### 4. Check it works

Open Claude in VS Code (the Claude icon in the top right, or the sidebar) and
type:

> Set up the project and start the site so I can see it.

Claude will install what's needed and start the site. Open
http://localhost:3000 in your browser and you should see the training site.
This copy runs only on your Mac, so nothing you do here affects the real site.

To see the new main website, type:

> Start the main website so I can see it.

Then open http://localhost:3002.

---

## Making a change

1. **Open the project** in VS Code and open Claude.
2. **Say what you want**, for example:
   - "Change the wording of the first quiz question in module one to…"
   - "Add our new helpline number to the footer."
   - "Make the button on the home page say 'Start training' instead."
3. **Check it** at http://localhost:3000. Ask for tweaks until you're happy.
4. **Put it live.** Say something like:
   > I'm happy with that, please put it live.

   Claude checks that everything still builds, saves the change, and sends
   it to GitHub. Within a couple of minutes it appears on
   https://training.itsnotgossip.org. Claude asks you to confirm before it
   sends anything.

That's it. You don't need to log in to GitHub or Vercel. Sending the change
up is enough.

### Changing the main website

It works the same way. Check your changes at http://localhost:3002, and say
"main website" so Claude knows which site you mean, for example:

- "On the main website, add a news post about…" (you can paste in the words)
- "Update Sophie's bio on the About page to say…"
- "Add a new salon to the Wall of Solidarity. Their logo is attached."
- "Change the phone number on the main website to…"

When you're happy, say "please save that". Because the main website isn't
live yet, saving it just stores your change safely on GitHub. It will be
there when the site launches.

## Things Claude will check with you first

- **Adding, removing or reordering module steps.** People part-way through a
  module could lose their place or quiz answers. Changing the wording inside
  a step is always fine.
- **Anything to do with the database, logins or website settings.** Claude
  will suggest checking with Graham.

## If something goes wrong

- **The change isn't on the live site after five minutes.** Ask Claude: "Did my
  last change go live? Can you check?"
- **Claude says the build failed.** Nothing has gone live, so the real site is
  unaffected. Ask Claude to explain and fix it.
- **The live site is broken after a change.** Ask Claude: "Please undo my last
  change and put the site back how it was." Then let Graham know.
- **Anything else.** Ask Claude to explain what's happening in plain English.
  If you're still unsure, stop and message Graham. Leaving it half-done
  breaks nothing.
