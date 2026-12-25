---
title: Work in your project repository, and hand it on
dek: How to add and change work in a project, what the teaching team sees, and what happens at each handoff.
time: 15 minutes to read
when: Lecture 6.1 (Tues Feb 9), the Week 6 discussion section, and every phase and handoff of the project
status: draft
type: technical
---

Each project has its own repository in the class organization, made from the class template. The repository travels with the project: your group works in it for one phase, then hands it to the next group, who keep building in the same place.

At any time your group can edit exactly one project repository: the one you currently hold. You can read all the others.

## Find your way around {Every phase}

::step
do: Open your project's repository.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p03
- path: Stanford-EarthSys115 > earthsys115-w27-p03
- tabs: *Code | Issues | Pull requests | Actions
- file: 1-question/ | Phase 1
- file: 2-literature/ | Phase 2
- file: 3-plan/ | Phase 3
- file: 4-analysis/ | Phase 4: data, code, charts
- file: receipt-memos/ | one memo per handoff
- file: images/ | Phase 5: pictures for the story
- file: css/ | the story's design (leave as is)
- file: js/ | the story's charts (leave as is)
- *file: story.md | Phase 5: the story's text
- *file: index.html | Phase 5: the story page, built from story.md
- file: METHODS.md | Phase 5: methods note
- file: ai-log/ | AI session records, written automatically
- file: AI_LOG.md | every phase: how you checked AI results

Your TA will tell you which repository you hold. There is a folder for each of Phases 1 to 4 and a folder for receipt memos.

Phase 5 has no folder of its own because the story is the repository's front page: `story.md` and `METHODS.md` sit at the top level, and `index.html` turns `story.md` into the published web page. Your story lives in this same repository, not a separate one, so it carries the whole trail of work that led to it.

::step
do: Read the phase folder before you start.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p03/tree/main/2-literature
- path: earthsys115-w27-p03 > 2-literature
- *file: README.md | what this phase needs
- file: HANDOFF.md | notes from the group before you
- small: What goes in this folder, and what the next group will need from you.

Every phase folder has a `README.md` saying what belongs in it. The group before you also left notes in its own phase folder. Read both before you change anything.

## Change and add files {Every phase}

::step
do: Edit a text file.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p03/blob/main/2-literature/synthesis.md
- path: earthsys115-w27-p03 > 2-literature > synthesis.md
- tabs: *Preview | Code | Blame
- *buttons: Raw | {copy} | {download} | *{pencil} | {caret}

Open a file and click the pencil {pencil} at the right of the toolbar above the text (GitHub labels it **Edit this file**). Text files ending in `.md` are written in Markdown: `#` for a heading, `**bold**`, `- ` for a list. The **Preview** tab shows how it will look.

::step
do: Commit straight to main.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p03/edit/main/2-literature/synthesis.md
- h: Commit changes
- input: Commit message = Add the three studies on rooftop solar costs
- *radio: Commit directly to the main branch
- radio: Create a new branch for this commit and start a pull request
- primary: Commit changes

In your project repository, commit directly to the **main** branch. Say what you changed in the message, as you would to a groupmate: "Add the three studies on rooftop solar costs", not "update".

::step
do: Upload data, PDFs or images.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p03/upload/main/4-analysis/data
- path: earthsys115-w27-p03 > 4-analysis > data
- h: Drag files here to add them to your repository
- *banner: rooftop_solar_by_county.csv · 412 KB
- input: Commit message = Add county rooftop solar data from NREL
- primary: Commit changes

Use **Add file**, then **Upload files**, and drag the files in. Put them in the folder for your phase. Files must be under 25 MB each in the browser. If yours are bigger, ask your TA before uploading.

::step
do: For bigger edits, open the web editor.
url: github.dev/Stanford-EarthSys115/earthsys115-w27-p03
- h: github.dev
- file: 4-analysis/ | open
- file: story.md | edited
- small: Press the period key on any repository page to open this editor.
- *button: Source Control: Commit & Push

On any repository page, press the **.** (period) key. A full editor opens in the browser, where you can change several files and commit them together. Use the source control panel on the left to commit.

If you use an AI assistant to write code, see the [AI tools guide](guide.html?g=ai-tools) for working on a copy on your own computer.

## Work together without overwriting each other {Every phase}

::step
do: Split the work by file.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p03/tree/main/2-literature
- path: earthsys115-w27-p03 > 2-literature
- file: sources-energy.md | Maya
- file: sources-health.md | Jordan
- file: sources-policy.md | Sam
- *file: synthesis.md | everyone, after the others are done

Two people editing the same file at the same moment is the main way to lose work. Give each person their own file, then combine them at the end.

Before you edit, reload the page so you are working on the latest version. If GitHub says the file has changed since you opened it, copy your text somewhere safe, reload, and add it again.

::step
do: See who changed what.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p03/commit/3f9c2a1
- h: Add the three studies on rooftop solar costs
- small: jdoe-climate committed 2 hours ago
- code: + ## Studies of installed cost (three found, all opened and checked)
- code: - TODO: find cost studies
- *banner: Green lines were added. Red lines were removed.

Click **Commits** on the repository page, then any commit, to see exactly what changed. This history is the record of who did what. The teaching team uses it alongside peer evaluations.

## Keep the AI log as you go {Every phase}

::step
do: Add an entry to AI_LOG.md.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p03/edit/main/AI_LOG.md
- path: earthsys115-w27-p03 > AI_LOG.md
- *area: ### 2027-02-15 · Phase 2 · who: Maya // **From:** ChatGPT chat, asked for studies of rooftop solar costs since 2020 // **How it was checked:** opened all six; two did not exist and were removed
- primary: Commit changes...

Sessions with Claude Code or Codex are recorded for you in `ai-log/sessions/` ([set up in the AI guide](guide.html?g=ai-tools)), so you never copy prompts by hand. What only you can write is how you checked the result. For each substantive result an AI tool gave you, add an entry to `AI_LOG.md`, newest at the top: which session or chat it came from, how you checked it, and what you kept. Log any use of the Claude or ChatGPT chat apps here too, since those are not recorded automatically.

Examples of good and weak entries are in [the guide to working with an AI assistant](guide.html?g=working-with-ai). The session records and the log are both graded in every phase. Never edit or delete a session record: a check runs on every push and flags it.

## Hand it on {The end of Phases 1 to 4}

::step
do: Before the deadline, commit everything.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p03
- h: earthsys115-w27-p03
- *banner: Phase 3 is due Monday at 5:00pm. What is on main then is what is graded and handed on.
- file: 2-literature/ | updated 3 hours ago
- file: AI_LOG.md | updated 3 hours ago

At 5:00pm on the due date, the day before the work is presented in class, the teaching team saves a copy of the main branch. (Phases 2 and 4 are due at 8:00am on the morning they are presented: Tues Feb 16 and Tues Mar 2.) That copy is what gets graded and handed to the next group in class. Anything you commit later does not count, and there are no extensions.

Commit as you go. Work that lives only on someone's laptop does not exist as far as the next group is concerned.

::step
do: Leave a note for the next group.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p03/blob/main/2-literature/HANDOFF.md
- path: earthsys115-w27-p03 > 2-literature > HANDOFF.md
- *area: ## What we did // ## What is solid // ## What we did not finish // ## Open questions for Phase 3
- primary: Commit changes...

In your phase folder, add a short note for the group that will receive the project: what you did, which files matter, what is unfinished, and what you would do next. They get only what is in the repository.

::step
do: After the handoff, your access switches.
url: github.com/Stanford-EarthSys115
- h: Your projects
- file: earthsys115-w27-p03 | read only now
- *file: earthsys115-w27-p07 | you can edit this one
- small: Changes take effect after class on the rotation day.

At the end of each rotation day, the TAs switch the repositories: you can no longer change the project you handed off, and you can now edit the one you received.

::step
do: Write your receipt memo.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p07/new/main/receipt-memos
- path: earthsys115-w27-p07 > receipt-memos
- *input: Name your file = receipt-memos/memo-phase-3.md
- area: Copy the headings from TEMPLATE.md in this folder and fill them in.
- primary: Commit changes...

Within 72 hours of receiving a project (sooner for the first memo, due Fri Feb 12 at 5:00pm), your group writes a one-page receipt memo in the `receipt-memos` folder. Copy the headings from `TEMPLATE.md`: what you received, what is strong, what is missing or wrong, three handoff ratings, what you will do, and questions for the sending group.

## Phase 5: the story {Phase 5}

::step
do: Your story is already a web page.
url: stanford-earthsys115.github.io/earthsys115-w27-p07
- h: The best places to fight fire before it starts
- small: Built from story.md in your repository
- *banner: Commit a change to story.md and the page updates within a minute or two.

The teaching team turns on publishing for every project. The story's address is shown on the repository's main page, on the right under **About**. Each time you commit a change to `story.md`, the page rebuilds within a minute or two.

The template's `README.md` explains how to write the story, add charts and use the class design system. The example story shows what a finished one looks like.

## Remember

- Edit only the repository you currently hold, and commit straight to **main**.
- Commit often, with messages a groupmate would understand.
- What is on main at the deadline (5:00pm on the due date; 8:00am for Phases 2 and 4) is graded and handed on.
- Keep the AI log up to date in every phase.
- Leave a handoff note, and write your receipt memo within 72 hours (the first by Fri Feb 12, 5:00pm).
