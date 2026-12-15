---
title: Set up an AI assistant through Stanford
dek: Stanford gives every student free accounts with Claude and with ChatGPT. Here is how to get one, sign in, and set it up to write code in your project.
time: 15 minutes, plus a wait for your account
when: Week 3 discussion section (Jan 18-22); you will need it from Phase 2 on
status: draft
type: technical
logos: claude/openai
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

Most of the class will want this part. The analysis in Phase 4 and the scrolling story in Phase 5 both mean writing code, and an AI assistant that works inside your project folder makes that much easier. If you are confident in your own coding and do not want AI help, this part is optional.

The assistant works on a copy of the repository on your computer, and you send the changes back to GitHub. GitHub Desktop is the app that keeps the two in step.

::step
do: Install GitHub Desktop and sign in.
url: desktop.github.com
- h: GitHub Desktop
- *primary: Download for macOS
- small: Also available for Windows

Download [GitHub Desktop](https://desktop.github.com), open it, and sign in with your GitHub account (on a Mac, **GitHub Desktop > Settings > Accounts**; on Windows, **File > Options > Accounts**).

::step
do: Clone your project repository.
app: desktop
repo: No repository
- h: Clone a repository
- tabs: *GitHub.com | GitHub Enterprise | URL
- input: = Filter your repositories
- small: Stanford-EarthSys115
- text: earthsys115-sandbox
- *text: **earthsys115-w27-p07**
- input: Local path = /Users/you/Documents/GitHub/earthsys115-w27-p07
- buttons: Cancel
- primary: Clone

In GitHub Desktop, choose **File**, then **Clone repository...**. On the **GitHub.com** tab, pick the project your group currently holds and click **Clone**. "Cloning" makes a copy of the repository on your computer, in the folder shown under **Local path**. ::step
do: Before each session, fetch your groupmates' work.
app: desktop
toolbar: *Fetch origin // Last fetched 2 hours ago
- tabs: *Changes | History
- small: No local changes

Before you start work, click **Fetch origin** at the top right. If it then says **Pull origin**, click that too. Now your copy has your groupmates' latest changes.

## For code: Claude Code or Codex

Both run in your computer's terminal, inside the project folder. They can read your files, run code, and make changes, and they ask before doing anything that changes your files. Pick the one that matches the account you requested.

::step
do: Open a terminal in the project folder.
app: desktop
- small: Repository menu
- text: Push
- text: Pull
- text: View on GitHub
- *menu: Open in Terminal
- text: Show in Finder
- text: Repository settings...

In GitHub Desktop, choose **Repository**, then **Open in Terminal** (or **Open in Command Prompt** on Windows). A terminal window opens, already in your project folder.

Any terminal program works: the one that comes with your computer (Terminal on a Mac, PowerShell or Windows Terminal on Windows), or another you prefer, such as iTerm2, Rex, Ghostty or Warp. To use one that GitHub Desktop does not open for you, start it and go to the project folder with `cd`, for example `cd ~/Documents/GitHub/earthsys115-w27-p07`. You can choose which terminal **Open in Terminal** starts in GitHub Desktop's settings, under **Integrations**.

::step
do: Make sure Python is installed.
app: terminal
title: Terminal: earthsys115-w27-p07
- *$: python3 --version
- >: Python 3.13.1

Type `python3 --version` and press Return. If you see a version number, you are set. On a Mac, if instead a window offers to install the command line developer tools, click **Install** and wait for it to finish. On Windows, install Python from [python.org](https://www.python.org/downloads/) and tick **Add python.exe to PATH** on the first screen.

You will likely use Python for your analysis anyway. Your project also needs it to record your AI sessions (see below).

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
do: Trust the project's settings, so your sessions are recorded.
app: terminal
title: Terminal: claude
- >: Do you trust the files in this folder?
- >: /Users/you/Documents/GitHub/earthsys115-w27-p07
- *>: > 1. Yes, proceed
- >:   2. No, exit

The first time you start Claude Code or Codex in your project folder, it asks whether you trust the folder. Choose **Yes**. This lets the project's own settings run, and one of them records your session.

**This is required for project work.** Every project repository records each session with Claude Code or Codex in `ai-log/sessions/`: every prompt you type, word for word, and every file the assistant changes or command it runs. That record shows your work to the teaching team and to the groups after you, so you no longer copy prompts into `AI_LOG.md` by hand. AI-written work with no session record counts as unlogged AI use.

In Codex, also type `/hooks` once, and trust the hooks it lists for this project. Codex skips a project's hooks until you do.

::step
do: Check that your first session was recorded.
app: desktop
- tabs: *Changes (1) | History
- *check: ai-log/sessions/2027-02-01-1412-jdoe-climate-claude-1a2b3c4d.md
- input: = Record my first AI session
- *primary: Commit to main

Ask the assistant anything, for example "What is in this repository?". Then look in GitHub Desktop: a new file in `ai-log/sessions/` appears under **Changes**. Commit and push it. Your TA will check that it is there.

If no file appears, ask your TA before you go on. Never edit or delete a session file. A check runs every time you push and flags any change to one.

::step
do: Ask for one small thing, and check it.
app: terminal
title: Terminal: claude
- $: claude
- *>: > Read 4-analysis/README.md and the plan in 3-plan/. Write a script that totals rooftop area by county from the CSV in 4-analysis/data, and tell me how to check the result.
- >: I'll start by reading the plan...

Describe the task in plain words, one piece at a time. Read what it proposes before you approve it. Then check the result yourself, for example against a total you can work out by hand.

::step
do: Commit your changes.
app: desktop
- tabs: *Changes (2) | History
- check: 4-analysis/code/area_by_county.py
- check: ai-log/sessions/2027-02-23-1412-jdoe-climate-claude-1a2b3c4d.md
- input: = Add county rooftop area script, checked against state total
- area: Description
- *primary: Commit to main

Back in GitHub Desktop, the **Changes** tab lists the files that changed, including your session record in `ai-log/sessions/`. Leave it ticked. In the **Summary** box at the bottom left, say what you did, then click **Commit to main**.

::step
do: Push, so your group can see it.
app: desktop
toolbar: *Push origin // 1 commit to push
- tabs: Changes | *History
- text: **Add county rooftop area script, checked against state total**
- small: you · just now

Click **Push origin** at the top right. Until you push, the changes exist only on your computer, and nobody else (including the teaching team) can see them.

## The rules for this class

- **No AI on homework or the midterm.** In the project, AI tools are encouraged.
- **Let it record.** Use Claude Code or Codex on the project only with the project's settings trusted, so each session is recorded in `ai-log/sessions/`. Commit those files with your work and never edit them.
- **Log your checks.** In `AI_LOG.md`, note how you checked each substantive result and what you kept, and log any use of the Claude or ChatGPT chat apps, which are not recorded automatically.
- **Check everything.** Every number, citation and claim must be checked against your data or a primary source. A citation that does not exist, or does not say what you claim, is a serious error.
- **Understand it.** Do not use a method or calculation you cannot explain and have not tested. The project description lists good ways to check.
- **Stanford's data rules apply.** Do not enter payment card numbers, export-controlled or government-restricted information into any AI tool.

## If you hit a limit

Standard accounts have usage limits that Stanford cannot raise or reset. If you reach one, you have to wait for it to clear. In Claude, see **Settings**, then **Usage**. In Codex, type `/status`. Problems with an account go to Stanford's help desk through the link on each service page.

Next: [work on your project with an AI assistant](guide.html?g=working-with-ai), with examples for different working styles.
