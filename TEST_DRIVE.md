# Test drive checklist

Before the guides go to students, each member of the teaching team should work through them on their own laptop, ideally with a fresh GitHub account or a browser profile where they are signed out, and note anything that does not match. Post problems in #earthsys115-w27, or edit the guide's Markdown file directly.

The screens are sketches drawn to match GitHub's layout and wording, with GitHub's own icons. What matters most is that every **button label, menu name and address** in the step text matches what you actually see.

## Before the test drive (setup the guides depend on)

- [ ] `earthsys115-sandbox` exists in Stanford-EarthSys115 with a `hello/` folder.
- [ ] Testers (and later all students) have **write** access to the sandbox, for example through a `students` team. Without it, "Add file" and committing to main will not work.
- [ ] A Canvas assignment called **GitHub username** exists in the Week 3 module.
- [ ] Each TA can send organization invitations during section, as students submit their Canvas usernames (the guide now says the invitation comes as soon as the TA sends it), and someone will merge sandbox pull requests.
- [ ] GitHub Desktop: sign-in path, **Clone a repository** dialog, **Fetch origin** / **Pull origin**, the **Repository** menu, the **Summary** box, **Commit to main**, **Push origin**. The sketches are from memory of the current app.

- [x] Force pushes and deleting the main branch are blocked on every `earthsys115-w27-*` repository (organization rule, 13 Dec 2026), so project history and the AI session records cannot be rewritten.

## Get set up on GitHub

Checked on 13 Dec 2026 against GitHub's live pages (signed out) and the screenshots in GitHub's own help pages: the organization page and its tabs, the repository page (tabs, the clock-icon **N Commits** link, folder icons), the file toolbar (**Preview / Code / Blame**, **Raw**, the pencil), the commits page, **Add file > Create new file**, the file-name box with **Cancel changes** and **Commit changes...**, the commit dialog's two radio options and the `<username>-patch-1` branch name, **Propose changes**, the **Compare & pull request** wording, and the 2FA path and button names. Still to check, because they need a signed-in or brand-new account:

- [ ] Sign-up page: heading (**Sign up for GitHub**?), the Google/Apple buttons, the Country/Region field, and whether the button says **Create account**. GitHub blocked automated access to this page, so the sketch is from memory.
- [ ] The puzzle and the emailed code.
- [ ] Whether GitHub asks personalization questions and offers plans, and what the skip button says.
- [ ] The menu under the profile picture, and **Settings**.
- [ ] Recovery codes screen: is **Download** the only button now?
- [ ] Invitation email wording and the **Join Stanford-EarthSys115** button; the invitation address works.
- [ ] The **Open a pull request** page: the base/compare line and **Create pull request**.
- [ ] Time: does it fit in 25 minutes for someone new to GitHub?

## Set up an AI assistant through Stanford

- [ ] **Get Claude for Education Standard** and **Get ChatGPT Edu Standard** buttons on the UIT pages, and the forms behind them.
- [ ] How long activation actually takes (Stanford does not say). Adjust the advice on when to request.
- [ ] Claude web sign-in: email, then **Continue with SSO**.
- [ ] ChatGPT sign-in: **Log in**, SUNet@stanford.edu, **Continue**.
- [ ] How to tell you are in the Stanford workspace and not a personal account, in each app. Add a step if it is not obvious.
- [ ] GitHub Desktop: **File > Clone repository**, **Fetch origin**, **Repository > Open in Terminal**, **Commit to main**, **Push origin**.
- [ ] Claude Code install command and first-run sign-in screen, with a Stanford account. Stanford's pages do not describe Claude Code sign-in, so this step is written from the general Claude Code sign-in and must be checked.
- [ ] Codex install (`npm install -g @openai/codex`), **Sign in with ChatGPT**, and choosing the Stanford workspace. Also not described on Stanford's pages.
- [ ] Windows: the PowerShell install command for Claude Code, and Command Prompt for Codex.
- [ ] **AI session records.** In a project repository made from the current template: Claude Code's trust question and its exact wording; whether Claude Code also asks to approve the project's hooks; Codex's trust question and its `/hooks` screen. Then confirm that a file appears in `ai-log/sessions/` with your prompts, and that pushing it gives a green check on GitHub.
- [ ] **AGENTS.md.** Ask the assistant for a substantive change (a new analysis script) and see whether it explains the change, suggests a check, and offers to draft an `AI_LOG.md` entry while leaving the check for you to write. Near the end, does it remind you to commit and push?
- [ ] The same on Windows, where the settings assume Python is installed and on the PATH.
- [ ] `python3 --version` on a new Mac: does it offer the developer tools install as described?
- [ ] Where usage is shown (Claude **Settings > Usage**; `/status` in Codex).

## Work in your project repository

- [ ] Project repositories' names. The guide uses `earthsys115-w27-p03` as an example; change it if the TAs name them differently.
- [ ] Each phase folder in the template has a `README.md`, and the template has a place for the handoff note. The guide asks groups to add `HANDOFF.md`.
- [ ] Upload limit in the browser (the guide says 25 MB).
- [ ] github.dev opens with the period key, and its commit button.
- [ ] How the TAs switch access at each rotation (not yet automated; the TA tools need a rotate command).
- [ ] Publishing from a private project repository (possible since the organization moved to GitHub Team on 13 Dec 2026): turn on Pages for one test project. On GitHub Team the repository stays private but the published story is public to anyone with the address (limiting it to members needs GitHub Enterprise).
- [ ] The story address appears under **About** on the repository page (the TAs must add it there when they set up each repository).

## Work on your project with an AI assistant

- [ ] Try each working style once on a sandbox copy: writing the code yourself with the chat app, Claude Code or Codex in the terminal, and the browser only (upload a CSV to the chat app, then **Add file > Upload files** on GitHub).
- [ ] Do the chat apps let a Stanford user share a link to a chat with classmates? The guide says "if the app lets you". Replace that with what is true.
- [ ] Make a chart by copying one of the template's examples, preview it with `python3 -m http.server 8000`, and check the guide's description matches.
- [ ] The "pick up where they left off" prompt: does the assistant's summary match the files?
- [ ] Are the good and weak log-entry examples the standard you want to grade to?
