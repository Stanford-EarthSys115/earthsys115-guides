---
title: Set up an AI assistant through Stanford
dek: Stanford gives every student free accounts with Claude and with ChatGPT. Here is how to get one, sign in, and, if you want, use it to write code for your project.
time: 15 minutes, plus a wait for your account
when: Week 4, so it is ready before the projects start
status: draft
---

You are encouraged to use AI tools in the project. You may not use them on homework or the midterm. Whatever you use, the course rules at the end of this guide apply.

Stanford has agreements with two companies, and students can have a free Standard account with either or both:

- **Claude for Education** (Anthropic), which includes the Claude chat app and Claude Code.
- **ChatGPT Edu** (OpenAI), which includes the ChatGPT chat app and Codex.

Either one is enough for this class, and you do not need a paid tier. Use the Stanford account, not a personal one: Stanford approves these tools for coursework only when you are signed in through Stanford.

## Request your account

::step
do: Open the Stanford service page.
url: uit.stanford.edu/service/claude
- h: Claude for Education
- text: The Standard tier is free to all active faculty, students, postdocs, and staff.
- *primary: Get Claude for Education Standard
- button: Get Claude for Education Premium

For Claude, go to [uit.stanford.edu/service/claude](https://uit.stanford.edu/service/claude) and click **Get Claude for Education Standard**.

For ChatGPT, go to [uit.stanford.edu/service/openai-chatgpt-edu](https://uit.stanford.edu/service/openai-chatgpt-edu) and click **Get ChatGPT Edu Standard**.

Do not choose Premium or Pro. They charge a monthly fee and are not needed.

::step
do: Sign in with your SUNet ID and submit the form.
url: stanford.service-now.com/it_services
- h: Get Claude for Education Standard
- text: Requested for: your name (from your SUNet ID)
- *primary: Submit

The request form opens in Stanford's help system, after you sign in with your SUNet ID. Submit it.

Stanford does not say how long activation takes, so request your account now, not the night before you need it.

::step
do: If you already have a personal Claude account with your Stanford email, keep it.
url: uit.stanford.edu/service/claude/faqs
- h: Claude for Education FAQs
- *banner: Personal accounts using a stanford.edu email stop working on January 1, 2027.
- text: Do not delete or close your personal account.

If you signed up for Claude yourself with your `@stanford.edu` address, do not delete that account. Follow the migration steps on the Claude FAQ page so your old chats move to the Stanford account.

## Sign in

::step
do: Sign in to Claude with Stanford single sign-on.
url: claude.ai
- h: Log in or sign up
- input: Email = sunetid@stanford.edu
- *primary: Continue with SSO

Go to [claude.ai](https://claude.ai), enter your `@stanford.edu` email, and choose **Continue with SSO**. You then sign in on Stanford's page as usual.

::step
do: Or sign in to ChatGPT.
url: chatgpt.com
- h: Welcome back
- input: Email address = sunetid@stanford.edu
- *primary: Continue

Go to [chatgpt.com](https://chatgpt.com), click **Log in**, enter your SUNet ID followed by `@stanford.edu`, click **Continue**, and finish signing in on Stanford's page.

If you see "workspace does not exist", try again in a private or incognito window.

::step
do: Optional: install the desktop app.
url: claude.ai/download
- h: Download Claude
- buttons: *Download for Mac | Download for Windows

Both companies offer desktop apps, at [claude.ai/download](https://claude.ai/download) and on [chatgpt.com](https://chatgpt.com). Sign in the same way. For reading papers and talking through a plan, the web or desktop app is all you need.

## For code: get your project onto your computer

You only need this part if you want an AI assistant to write or change code for your analysis (usually in Phase 4) or your story (Phase 5). The assistant works on a copy of the repository on your computer, and you send the changes back to GitHub.

::step
do: Install GitHub Desktop and sign in.
url: desktop.github.com
- h: GitHub Desktop
- *primary: Download for macOS
- small: Also available for Windows

Download [GitHub Desktop](https://desktop.github.com) and sign in with your GitHub account. It is the simplest way to copy a repository to your computer and send changes back.

::step
do: Clone your project repository.
app: terminal
title: GitHub Desktop
- *>: File > Clone repository...
- >: Stanford-EarthSys115/earthsys115-w27-p07
- >: Local path: Documents/GitHub/earthsys115-w27-p07
- >: [ Clone ]

In GitHub Desktop, choose **File**, then **Clone repository**, pick the project you currently hold, and click **Clone**. Before you start each session, click **Fetch origin** so you have your groupmates' latest work.

## For code: Claude Code or Codex

Both run in your computer's terminal, inside the project folder. They can read your files, run code, and make changes, and they ask before doing anything that changes your files. Pick the one that matches the account you requested.

::step
do: Open a terminal in the project folder.
app: terminal
title: Terminal: earthsys115-w27-p07
- >: In GitHub Desktop: Repository > Open in Terminal
- $: pwd
- >: /Users/you/Documents/GitHub/earthsys115-w27-p07

In GitHub Desktop, choose **Repository**, then **Open in Terminal** (or **Open in Command Prompt** on Windows).

::step
do: Install and start Claude Code.
app: terminal
title: Terminal: earthsys115-w27-p07
- $: curl -fsSL https://claude.ai/install.sh | bash
- >: Claude Code installed.
- *$: claude

On a Mac, install Claude Code with the first command shown. On Windows, open PowerShell and run `irm https://claude.ai/install.ps1 | iex`. Then type `claude` and press Return.

::step
do: Sign in with your Stanford Claude account.
app: terminal
title: Terminal: claude
- >: Select login method:
- *>: > Claude account with subscription
- >:   Anthropic Console account
- >: Opening your browser to sign in...

The first time, Claude Code asks how to sign in. Choose your **Claude account**. Your browser opens: sign in with your Stanford email and **Continue with SSO**, as before, then come back to the terminal.

::step
do: Or install and start Codex.
app: terminal
title: Terminal: earthsys115-w27-p07
- $: npm install -g @openai/codex
- *$: codex
- >: Sign in with ChatGPT
- >: Choose a workspace: Stanford University

If you chose ChatGPT Edu, install Codex with `npm install -g @openai/codex` (this needs Node.js from [nodejs.org](https://nodejs.org)), then type `codex`. Choose **Sign in with ChatGPT**, sign in with your Stanford account, and pick the Stanford workspace if asked.

Stanford allows Codex on your own computer only. Codex Cloud is turned off for Stanford accounts.

::step
do: Ask for one small thing, and check it.
app: terminal
title: Terminal: claude
- $: claude
- *>: > Read 4-analysis/README.md and the plan in 3-plan/. Write a script that totals rooftop area by county from the CSV in 4-analysis/data, and tell me how to check the result.
- >: I'll start by reading the plan...

Describe the task in plain words, one piece at a time. Read what it proposes before you approve it. Then check the result yourself, for example against a total you can work out by hand.

::step
do: Send your changes back to GitHub.
app: terminal
title: GitHub Desktop
- >: Changes (2)
- >: 4-analysis/code/area_by_county.py
- >: AI_LOG.md
- >: Summary: Add county rooftop area script, checked against state total
- *>: [ Commit to main ]   then   [ Push origin ]

Back in GitHub Desktop, you will see the changed files. Write a summary, click **Commit to main**, then **Push origin**. Until you push, the changes exist only on your computer.

## The rules for this class

- **No AI on homework or the midterm.** In the project, AI tools are encouraged.
- **Log it.** Every substantive use goes in `AI_LOG.md`: what you asked, what you used, and how you checked it.
- **Check everything.** Every number, citation and claim must be checked against your data or a primary source. A citation that does not exist, or does not say what you claim, is a serious error.
- **Understand it.** Do not use a method or calculation you cannot explain and have not tested. The project description lists good ways to check.
- **Stanford's data rules apply.** Do not enter payment card numbers, export-controlled or government-restricted information into any AI tool.

## If you hit a limit

Standard accounts have usage limits that Stanford cannot raise or reset. If you reach one, you have to wait for it to clear. In Claude, see **Settings**, then **Usage**. In Codex, type `/status`. Problems with an account go to Stanford's help desk through the link on each service page.
