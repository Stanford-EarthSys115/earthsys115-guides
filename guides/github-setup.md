---
title: Get set up on GitHub
dek: By the end you will have a GitHub account, be a member of the class organization, and have made your first change to a shared repository.
time: 25 minutes
when: Week 3 discussion section (Jan 18-22)
status: draft
type: technical
logos: github
---

Every project in this class lives in a GitHub repository: a shared folder that remembers every change anyone makes to it, and who made it. You do not need to know how to code. Almost everything happens in a web browser, by editing text and uploading files.

Bring a laptop to your Week 3 section. If you already have a GitHub account, skip to step 5.

## Make an account

::step
do: Go to github.com/signup.
url: github.com/signup
- h: Sign up for GitHub
- buttons: Continue with Google | Continue with Apple
- small: or
- *input: Email* = sunetid@stanford.edu
- input: Password*
- input: Username*
- input: Your Country/Region* = United States of America
- primary: Create account

Fill in the form with your Stanford email, not the Google or Apple buttons. Choose a password you do not use anywhere else.

::step
do: Choose a username.
url: github.com/signup
- h: Sign up for GitHub
- input: Email* = sunetid@stanford.edu
- input: Password* = ••••••••••••
- *input: Username* = jdoe-climate
- input: Your Country/Region* = United States of America
- primary: Create account

Your username is public. It appears on every change you make, and it may follow you after this class, so pick one you would be happy to put on a résumé.

It does not have to be your real name. The teaching team keeps a private list matching usernames to students. When the form is filled in, click **Create account**.

::step
do: Confirm your email.
url: github.com/account_verifications
- h: Confirm your email address
- text: We sent a code to sunetid@stanford.edu
- *input: Enter code
- primary: Continue

GitHub may first ask you to solve a short puzzle to show you are a person. Then it emails a code to your Stanford address. Type it in.

::step
do: Pick the free plan.
url: github.com
- h: Welcome to GitHub
- text: How many team members will be working with you?
- text: Are you a student or teacher?
- *button: Skip personalization

If GitHub asks questions about you, you can skip them. If it offers a paid plan, choose **Free**. Nothing in this class costs money.

## Secure your account

::step
do: Open your settings.
url: github.com
- small: Menu under your profile picture, top right
- h: jdoe-climate
- text: Your profile
- text: Your repositories
- text: Your organizations
- text: Your stars
- *menu: Settings

Click your profile picture in the top right corner, then **Settings**.

::step
do: Turn on two-factor authentication.
url: github.com/settings/security
- path: Settings > Password and authentication
- h: Two-factor authentication
- text: Two-factor authentication is not enabled yet.
- *primary: Enable two-factor authentication

In the list on the left, choose **Password and authentication**, then **Enable two-factor authentication**. GitHub requires it for anyone who contributes to a repository, so you may as well do it now.

Use an authenticator app on your phone. GitHub Mobile works, and so does Duo Mobile if you already have it for Stanford.

::step
do: Save your recovery codes.
url: github.com/settings/two_factor_authentication/setup
- h: Save your recovery codes
- code: 1a2b3-c4d5e  6f7g8-h9i0j  ...
- *button: {download} Download
- primary: I have saved my recovery codes

GitHub gives you a list of recovery codes. Click **Download** and keep the file somewhere safe, such as your password manager. Then click **I have saved my recovery codes**. The codes are the only way back in if you lose your phone.

::step
do: Optional: get the Student Developer Pack.
url: education.github.com/pack
- h: GitHub Student Developer Pack
- text: Free access to developer tools for verified students.
- *primary: Sign up for Student Developer Pack

If you like, apply at [education.github.com/pack](https://education.github.com/pack) with your Stanford email. It is free and adds extras, but you do not need it for this class.

## Join the class

::step
do: Tell us your username.
url: canvas.stanford.edu
- path: EarthSys 115 > Modules > Week 3
- h: GitHub username
- *input: Your GitHub username = jdoe-climate
- primary: Submit

Submit your username in the Canvas assignment called **GitHub username**. Only the teaching team sees it. Your TA uses it to invite you to the class organization, during section.

::step
do: Accept the invitation.
url: github.com/orgs/Stanford-EarthSys115/invitation
- h: You've been invited to join the Stanford-EarthSys115 organization
- text: Invited by a member of the teaching team
- *primary: Join Stanford-EarthSys115
- button: Decline

As soon as your TA sends the invitation, GitHub emails your Stanford address, inviting you to **Stanford-EarthSys115**. Click the link in it and accept. Tell your TA if nothing has arrived after a few minutes.

If you cannot find the email, go to [github.com/orgs/Stanford-EarthSys115/invitation](https://github.com/orgs/Stanford-EarthSys115/invitation) while signed in.

::step
do: Look around the class organization.
url: github.com/Stanford-EarthSys115
- h: Stanford-EarthSys115
- small: EarthSys 115: Science for Sustainable Solutions (Stanford)
- tabs: Overview | *Repositories | Projects | Packages | People
- link: earthsys115-project-template
- small: Public template · the starting point for every project
- link: earthsys115-sandbox
- small: Private · practice here
- link: earthsys115-class-exercises
- small: Private · in-class exercises

As a member you can read every repository in the organization, including every project once the projects start. You can only change the ones you have been given access to.

::step
do: Get to know the repository.
url: github.com/Stanford-EarthSys115/earthsys115-project-template
- path: Stanford-EarthSys115 > earthsys115-project-template
- tabs: *Code | Issues | Pull requests | Actions | Projects | Insights
- buttons: {branch} main {caret} | Go to file | Code {caret}
- small: ProfFate  Point links at the renamed organization · last week · {history} 10 Commits
- *file: 1-question/ | Class project repository with the example story
- *file: 2-literature/ | Class project repository with the example story
- file: 3-plan/
- file: 4-analysis/
- file: README.md | Point links at the renamed organization
- file: story.md

Click **earthsys115-project-template**. A **repository** (or "repo") is the basic unit of GitHub. It is one project's folder: all its files and subfolders, plus the complete history of every change, plus a list of who is allowed to change it.

Everything else on GitHub hangs off a repository. Commits, pull requests, access and the published story page all belong to one repository. When we say "your project," we mean your project's repository, and when your group hands a project on, the repository is what changes hands.

Each project in this class gets its own repository, copied from this template, so every project starts with the same folders.

## Make your first change

The **earthsys115-sandbox** repository is for practice. Nothing you do there is graded, and nothing can break.

::step
do: Open the sandbox's hello folder.
url: github.com/Stanford-EarthSys115/earthsys115-sandbox
- path: earthsys115-sandbox > hello
- tabs: *Code | Issues | Pull requests | Actions | Projects
- file: README.md
- file: hello-from-the-teaching-team.md

Go to the **earthsys115-sandbox** repository and click the **hello** folder.

::step
do: Add a file.
url: github.com/Stanford-EarthSys115/earthsys115-sandbox/tree/main/hello
- path: earthsys115-sandbox > hello
- buttons: *Add file {caret} | {more}
- *menu: {plus} Create new file
- menu: Upload files
- small: ProfFate  Start the sandbox with a hello folder · yesterday · {history} History

Above the list of files, click **Add file**, then **Create new file**.

::step
do: Name it and write one sentence.
url: github.com/Stanford-EarthSys115/earthsys115-sandbox/new/main/hello
- *path: earthsys115-sandbox > hello > `jdoe-climate.md`  in main
- buttons: Cancel changes
- primary: Commit changes...
- tabs: *Edit | Preview
- area: A sustainability question I would like answered: // How much of California's electricity could come from rooftop solar on parking lots?

In the box after **hello /**, type your username followed by `.md`. In the box, write one research question you would like to see answered. It can be one of the questions from your homework.

Files ending in `.md` are plain text written in Markdown. Click **Preview** to see how it will look.

::step
do: Commit your change.
url: github.com/Stanford-EarthSys115/earthsys115-sandbox/new/main/hello
- h: Commit changes
- input: Commit message = Add hello file for jdoe-climate
- area: Add an optional extended description...
- *radio: {commit} Commit directly to the `main` branch
- radio: {pr} Create a **new branch** for this commit and start a pull request
- buttons: Cancel
- primary: Commit changes

A **commit** saves your change, with a short message saying what you did. Write a message a classmate would understand, choose **Commit directly to the main branch**, and click **Commit changes**.

This is how you will work in your project repository: edit, describe what changed, commit.

::step
do: See the history.
url: github.com/Stanford-EarthSys115/earthsys115-sandbox/commits/main
- h: Commits
- buttons: {branch} main {caret}
- small: {commit} Commits on Feb 1, 2027
- *text: **Add hello file for jdoe-climate**
- small: jdoe-climate committed now
- text: **Add hello file for arivera**
- small: arivera committed 3 minutes ago
- text: **Start the sandbox with a hello folder**
- small: ProfFate committed yesterday

Go back to the repository's main page. Just above the list of files, on the right, click **{history} Commits** (inside a folder, the same link says **{history} History**). Your change is at the top, next to everyone else's.

The teaching team sees this record too. In the projects, it shows what each group added in each phase.

## Practice a pull request

Some class exercises ask everyone to submit work to the same repository. You do that with a **pull request**: a proposed change that someone else reviews and accepts.

So far you have committed straight to the repository's main copy, called the **main branch**. A pull request works differently. Your edit goes onto a separate copy, a new **branch**, so the main branch stays exactly as it was. You then ask the repository's owners to "pull" your change into main. They can read it, comment on it, and accept it (GitHub calls this **merging**) or turn it down.

::step
do: Edit your file.
url: github.com/Stanford-EarthSys115/earthsys115-sandbox/blob/main/hello/jdoe-climate.md
- path: earthsys115-sandbox > hello > jdoe-climate.md
- small: jdoe-climate  Add hello file for jdoe-climate · 5 minutes ago · {history} History
- tabs: *Preview | Code | Blame
- *buttons: Raw | {copy} | {download} | *{pencil} | {caret}
- text: A sustainability question I would like answered:

Open your file. In the toolbar just above the text, at the right, click the pencil {pencil}. If you hold the mouse over it, GitHub labels it **Edit this file**. Add a second sentence: why the answer matters, or who would use it.

::step
do: Propose the change as a pull request.
url: github.com/Stanford-EarthSys115/earthsys115-sandbox/edit/main/hello/jdoe-climate.md
- h: Commit changes
- input: Commit message = Say why my question matters
- area: Add an optional extended description...
- radio: {commit} Commit directly to the `main` branch
- *radio: {pr} Create a **new branch** for this commit and start a pull request
- banner: {branch} jdoe-climate-patch-1
- buttons: Cancel
- primary: Propose changes

Click **Commit changes...**, but this time choose **Create a new branch for this commit and start a pull request**, then **Propose changes**.

This is the difference from before. Your edit is saved on a new branch, which GitHub names after you (here `jdoe-climate-patch-1`), and the main branch is untouched. Anyone looking at main still sees your file as it was. The pull request you open next is your request to bring the change from your branch into main.

::step
do: Open the pull request.
url: github.com/Stanford-EarthSys115/earthsys115-sandbox/compare
- h: Open a pull request
- small: {branch} base: main ← compare: jdoe-climate-patch-1  ✓ Able to merge.
- input: Add a title = Say why my question matters
- tabs: *Write | Preview
- area: Add your description here...
- *primary: Create pull request

GitHub opens a page showing the two branches: **base** is where the change will go (main), and **compare** is your branch. Check the title and click **Create pull request**. A TA will look at it and merge it into the main branch. You will get an email when they do.

That is the whole cycle. In the in-class exercises, you will submit your answers exactly this way.

## Before you leave section

- You can sign in to GitHub, with two-factor authentication turned on and your recovery codes saved.
- Your username is on Canvas.
- You have accepted the invitation and joined **Stanford-EarthSys115**.
- Your hello file is in the sandbox, and you have opened one pull request.

If any of these did not work, tell your TA before you leave. Next: [set up an AI assistant through Stanford](guide.html?g=ai-tools).
