---
title: Get set up on GitHub
dek: By the end you will have a GitHub account, be a member of the class organization, and have made your first change to a shared repository.
time: 25 minutes
when: Week 4 discussion section
status: draft
logos: github
---

Every project in this class lives in a GitHub repository: a shared folder that remembers every change anyone makes to it, and who made it. You do not need to know how to code. Almost everything happens in a web browser, by editing text and uploading files.

Bring a laptop to your Week 4 section. If you already have a GitHub account, skip to step 5.

## Make an account

::step
do: Go to github.com/signup.
url: github.com/signup
- h: Create your free account
- *input: Email = sunetid@stanford.edu
- input: Password
- input: Username
- primary: Continue

Use your Stanford email. Choose a password you do not use anywhere else.

::step
do: Choose a username.
url: github.com/signup
- h: Create your free account
- input: Email = sunetid@stanford.edu
- input: Password = ••••••••••••
- *input: Username = jdoe-climate
- primary: Continue

Your username is public. It appears on every change you make, and it may follow you after this class, so pick one you would be happy to put on a résumé.

It does not have to be your real name. The teaching team keeps a private list matching usernames to students.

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
- tabs: Dashboard | Explore
- *menu: Your profile picture (top right) > Settings
- text: Your repositories
- text: Your organizations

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
- *buttons: *Download | Print | Copy
- primary: I have saved my recovery codes

GitHub gives you a list of recovery codes. Download them and keep them somewhere safe, such as your password manager. They are the only way back in if you lose your phone.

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
- path: EarthSys 115 > Modules > Week 4
- h: GitHub username
- *input: Your GitHub username = jdoe-climate
- primary: Submit

Submit your username in the Canvas assignment called **GitHub username**. Only the teaching team sees it. We use it to invite you to the class organization.

::step
do: Accept the invitation.
url: github.com/orgs/Stanford-EarthSys115/invitation
- h: You've been invited to join the Stanford-EarthSys115 organization
- text: Invited by a member of the teaching team
- *primary: Join Stanford-EarthSys115
- button: Decline

Within a day or so you will get an email from GitHub inviting you to **Stanford-EarthSys115**. Click the link in it and accept.

If you cannot find the email, go to [github.com/orgs/Stanford-EarthSys115/invitation](https://github.com/orgs/Stanford-EarthSys115/invitation) while signed in.

::step
do: Look around the class organization.
url: github.com/Stanford-EarthSys115
- h: Stanford-EarthSys115
- tabs: Overview | *Repositories | People
- file: earthsys115-project-template | the class template
- file: earthsys115-sandbox | practice here
- file: earthsys115-class-exercises | in-class exercises

As a member you can read every repository in the organization, including every project once the projects start. You can only change the ones you have been given access to.

::step
do: Get to know the repository.
url: github.com/Stanford-EarthSys115/earthsys115-project-template
- path: Stanford-EarthSys115 > earthsys115-project-template
- tabs: *Code | Issues | Pull requests
- *file: 1-question | folder
- *file: 2-literature | folder
- file: README.md | what this repository is for
- file: story.md | the story text
- link: Commits (full history)

Click **earthsys115-project-template**. A **repository** (or "repo") is the basic unit of GitHub. It is one project's folder: all its files and subfolders, plus the complete history of every change, plus a list of who is allowed to change it.

Everything else on GitHub hangs off a repository. Commits, pull requests, access and the published story page all belong to one repository. When we say "your project," we mean your project's repository, and when your group hands a project on, the repository is what changes hands.

Each project in this class gets its own repository, copied from this template, so every project starts with the same folders.

## Make your first change

The **earthsys115-sandbox** repository is for practice. Nothing you do there is graded, and nothing can break.

::step
do: Open the sandbox's hello folder.
url: github.com/Stanford-EarthSys115/earthsys115-sandbox
- path: earthsys115-sandbox > hello
- tabs: *Code | Issues | Pull requests
- file: README.md
- file: hello-from-the-teaching-team.md

Go to the **earthsys115-sandbox** repository and click the **hello** folder.

::step
do: Add a file.
url: github.com/Stanford-EarthSys115/earthsys115-sandbox/tree/main/hello
- path: earthsys115-sandbox > hello
- *buttons: *Add file | Code
- menu: + Create new file
- menu: Upload files

Click **Add file**, then **Create new file**.

::step
do: Name it and write one sentence.
url: github.com/Stanford-EarthSys115/earthsys115-sandbox/new/main/hello
- *input: Name your file = hello/jdoe-climate.md
- tabs: *Edit | Preview
- area: A sustainability question I would like answered: // How much of California's electricity could come from rooftop solar on parking lots?
- primary: Commit changes...

Name the file with your username followed by `.md`. In the box, write one research question you would like to see answered. It can be one of the questions from your homework.

Files ending in `.md` are plain text written in Markdown. Click **Preview** to see how it will look.

::step
do: Commit your change.
url: github.com/Stanford-EarthSys115/earthsys115-sandbox/new/main/hello
- h: Commit changes
- input: Commit message = Add hello file for jdoe-climate
- *radio: Commit directly to the main branch
- radio: Create a new branch for this commit and start a pull request
- primary: Commit changes

A **commit** saves your change, with a short message saying what you did. Write a message a classmate would understand, choose **Commit directly to the main branch**, and click **Commit changes**.

This is how you will work in your project repository: edit, describe what changed, commit.

::step
do: See the history.
url: github.com/Stanford-EarthSys115/earthsys115-sandbox/commits/main
- h: Commits on main
- *file: Add hello file for jdoe-climate | jdoe-climate · now
- file: Add hello file for arivera | arivera · 3 minutes ago
- file: Add hello file for teaching team | earthsys115-ta · yesterday

Go back to the repository's main page and click the clock icon labeled **Commits** (or **History**). Your change is at the top, next to everyone else's.

The teaching team sees this record too. In the projects, it shows what each group added in each phase.

## Practice a pull request

Some class exercises ask everyone to submit work to the same repository. You do that with a **pull request**: a proposed change that someone else reviews and accepts.

::step
do: Edit your file.
url: github.com/Stanford-EarthSys115/earthsys115-sandbox/blob/main/hello/jdoe-climate.md
- path: earthsys115-sandbox > hello > jdoe-climate.md
- *buttons: *Edit this file (pencil icon) | Raw
- text: A sustainability question I would like answered:

Open your file and click the pencil icon, **Edit this file**. Add a second sentence: why the answer matters, or who would use it.

::step
do: Propose the change as a pull request.
url: github.com/Stanford-EarthSys115/earthsys115-sandbox/edit/main/hello/jdoe-climate.md
- h: Commit changes
- input: Commit message = Say why my question matters
- radio: Commit directly to the main branch
- *radio: Create a new branch for this commit and start a pull request
- primary: Propose changes

Click **Commit changes...**, but this time choose **Create a new branch for this commit and start a pull request**, then **Propose changes**.

::step
do: Open the pull request.
url: github.com/Stanford-EarthSys115/earthsys115-sandbox/compare
- h: Open a pull request
- input: Add a title = Say why my question matters
- area: Add a description
- *primary: Create pull request

Check the title and click **Create pull request**. A TA will look at it and merge it into the main branch. You will get an email when they do.

That is the whole cycle. In the in-class exercises, you will submit your answers exactly this way.

## Before you leave section

- You can sign in to GitHub, with two-factor authentication turned on and your recovery codes saved.
- Your username is on Canvas.
- You have joined **Stanford-EarthSys115**.
- Your hello file is in the sandbox, and you have opened one pull request.

If any of these did not work, tell your TA before you leave. Next: [set up an AI assistant through Stanford](guide.html?g=ai-tools).
