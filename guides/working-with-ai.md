---
title: Work on your project with an AI assistant
dek: Three ways to work, depending on how much code you want to write yourself, and what every way has in common: the work lands in the repository, it is checked, and your group can pick it up.
time: 20 minutes to read; come back to it in Phases 4 and 5
when: Before Phase 4, after you have set up an assistant
status: draft
logos: claude/openai
---

There is no single right way to use an AI assistant on your project, and people in the same group can work differently. Pick the style below that fits you. Whichever you choose, three things stay the same:

- **The work ends up in the repository.** Code in `4-analysis/code/`, data in `4-analysis/data/`, charts in `4-analysis/charts/`, text in `story.md` and `METHODS.md`. Nothing that matters lives only in a chat window or on your laptop.
- **You check it, and say how.** Every number, chart and claim an assistant gives you gets checked, and the check goes in `AI_LOG.md`.
- **Your group can see it.** Commits show what changed, session records in `ai-log/sessions/` show what was asked, and `AI_LOG.md` and `HANDOFF.md` say what to trust and what is left.

The three styles:

- **You write the code** (Python, R or MATLAB), and the assistant explains, answers questions and reviews. Best if you can code, or want to learn.
- **The assistant writes the code, from your terminal** (Claude Code or Codex). You describe each step, read what it proposes, run it and check it. This is how most of the class will work.
- **Everything in the browser** (the Claude or ChatGPT chat app). Nothing to install, but more copying by hand, and nothing is recorded for you.

## If you write the code yourself

::step
do: Ask for explanations, not finished code.
url: claude.ai
- h: New chat
- *area: I'm writing Python with pandas to total rooftop area by county from rooftops.csv. Here is my code and the error it gives. // Explain what is going wrong and how to fix it. Don't rewrite the whole script.
- small: Claude can make mistakes. Please double-check responses.

Paste in the code and the exact error, and say what you are trying to do. Ask what is wrong and why, so you can fix it yourself and understand the fix.

Use of a chat app is not recorded automatically. If it shaped your code, add a line to `AI_LOG.md`.

::step
do: In MATLAB? Save your work where the story can use it.
app: terminal
title: MATLAB: area_by_county.m
- >: % 4-analysis/code/area_by_county.m
- >: % Needs: 4-analysis/data/rooftops.csv. Writes: 4-analysis/data/area_by_county.csv
- >: T = readtable('4-analysis/data/rooftops.csv');
- >: G = groupsummary(T, 'county', 'sum', 'area_m2');
- *>: writetable(G, '4-analysis/data/area_by_county.csv');

MATLAB works fine for the analysis (Stanford has a license). Keep the `.m` files in `4-analysis/code/`, and write every result the story needs to a CSV file in `4-analysis/data/`. The story's charts read CSV files, not MATLAB figures.

The same goes for R and for Python notebooks: the code in `code/`, the results as CSV in `data/`.

::step
do: Before you commit, ask for a review.
app: terminal
title: Terminal: claude
- $: claude
- *>: > Review 4-analysis/code/area_by_county.py for mistakes. Don't change anything. List problems, most serious first, and say how I could test each one.
- >: 1. Line 14 drops rows with a missing county. 212 of 9,840 rows...

Starting Claude Code or Codex in the project folder just to review your code is a good habit, and this session is recorded. Ask it not to change anything, then fix what you agree with yourself.

## If the assistant writes the code, from your terminal

::step
do: Start from the plan, and ask for steps before code.
app: terminal
title: Terminal: claude
- $: claude
- *>: > Read 3-plan/plan.md and 4-analysis/README.md. Before writing any code, list the steps you would take to produce the plan's first figure, and anything in the plan that is unclear or will not work.
- >: Here is how I would approach it...

Phase 4 carries out the plan you inherited. Have the assistant read it first and propose steps. Read the steps, and push back on anything that changes the plan without saying so. If the plan cannot be followed, decide as a group, and note the change in `4-analysis/results.md`.

::step
do: Go one piece at a time, and look at every result.
app: terminal
title: Terminal: claude
- >: > Do step 1 only: load the CSV, drop rows with no county, and print how many rows were dropped and the first five rows.
- >: Wrote 4-analysis/code/area_by_county.py
- *$: python 4-analysis/code/area_by_county.py
- >: Dropped 212 rows with no county. Kept 9,628.

Ask for one step, run it, and read the output before going on. A step you have looked at is far easier to trust, and to explain to the next group, than a finished script you have not.

The assistant asks before it changes files or runs commands. Read what it wants to do before you say yes.

::step
do: Check the numbers before they go anywhere.
app: terminal
title: Terminal: claude
- *>: > The statewide total is 1,840 km². Write a separate short check that adds up the county totals and compares them with the total in the raw file. Then tell me one number I could work out by hand to check.
- >: Check passed: county sums match the raw total (1,840.2 km²).

Ask for a check that works differently from the analysis: a total that must match, a known value from the source, a tiny case you can do by hand, or a back-of-envelope estimate. Then do at least one check yourself. That check is what goes in the log.

::step
do: After a substantive change, write the log entry.
app: terminal
title: Terminal: claude
- >: That's a substantive change. Want me to draft an AI_LOG.md entry? I'll leave "How we checked it" for you.
- *>: > Yes. I checked the county totals against the raw file and against LA County's published figure.

The project's instructions tell the assistant to offer this after a substantive change. It can draft what was asked and what it made, and name the session file. **You** write how you checked it, because only you know. If nothing has been checked yet, it goes under "Not yet checked".

Then commit the code, the data, the log entry and the session record together, and push.

## If you work in the browser

::step
do: Upload your data to the chat, and ask to see the code.
url: chatgpt.com
- h: ChatGPT Edu
- small: rooftops.csv
- *area: Total area_m2 by county in this file and save the result as a CSV. Show me the Python code you used, and how many rows had no county.

The chat apps can run code on a file you upload. Ask them to show the code, not just the answer, so that the code can go in the repository and the next group can run it.

::step
do: Put the code and the results in the repository.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p07/upload/main/4-analysis
- path: earthsys115-w27-p07 > 4-analysis
- *banner: Drag files here to add them to your repository
- file: code/area_by_county.py | the code, copied from the chat
- file: data/area_by_county.csv | the result, downloaded
- primary: Commit changes

Download the result, save the code as a `.py` file, and upload both in GitHub (**Add file**, then **Upload files**) into the right folders.

The chat is not recorded automatically, so the log entry matters more here. Paste in the prompts that produced the result, or a link to the chat if the app lets you share one with classmates, and say how you checked it.

## Writing text with an assistant

::step
do: Write the point yourself, then let the assistant tighten it.
url: claude.ai
- h: New chat
- *area: Here is a paragraph from our story and our summary_stats.csv. Tighten the paragraph to about 60 words for a general reader. Keep every number exactly as it is in the CSV. Mark any sentence the CSV does not support.

Draft the main point of each paragraph yourself, in plain words. An assistant is good at making a paragraph shorter and clearer, and bad at knowing what your results mean.

Give it the file the numbers come from, and ask it to keep every number unchanged and flag anything unsupported. Then check each number in the new version against the file yourself.

- **Never let it add a citation** you have not opened. Ask it to point out where a citation is needed, and find the source yourself.
- For `METHODS.md`, the same rule: it can tidy what you wrote, not tell you what you did.

## Making figures

::step
do: Ask for a chart file, not a picture.
app: terminal
title: Terminal: claude
- *>: > Copy 4-analysis/charts/net-benefit-by-tenth.json to rooftop-by-county.json. Point it at data/area_by_county.csv, one bar per county sorted by area, the largest county in token:accent and the rest in token:context.
- >: Wrote 4-analysis/charts/rooftop-by-county.json

The story's figures are **a CSV file plus a chart file** in `4-analysis/charts/`, written in Vega-Lite. Never hand off a picture: the next group needs to restyle the chart and check its numbers. Start from the template's example closest to what you want. The template's `README.md` explains the color names.

::step
do: Look at it in the story before you commit.
app: terminal
title: Terminal: earthsys115-w27-p07
- *$: python3 -m http.server 8000
- >: Serving HTTP on :: port 8000 ...
- >: Open http://localhost:8000 in your browser

Add the chart to `story.md` (`chart: rooftop-by-county`), start a preview with the line shown, and open the page. Check that the chart shows what the sentence beside it says, and look at it on your phone too.

If you made exploratory plots in Python or MATLAB along the way, that is fine. The finished figure still goes in as data plus a chart file.

## Writing log entries

::step
do: A useful log entry.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p07/blob/main/AI_LOG.md
- path: earthsys115-w27-p07 > AI_LOG.md
- *area: ### 2027-02-25 · Phase 4 · who: Maya · Claude Code // **What we asked:** session 2027-02-25-1412-maya-k-claude-1a2b3c4d.md // **What it gave us:** area_by_county.py and area_by_county.csv // **How we checked it:** county sums match the raw total (1,840 km²); LA County within 3% of the county's published figure // **What we kept:** all of it; dropped 212 rows with no county (noted in results.md) // **Not yet checked:** whether the 212 dropped rows are spread evenly

A good entry names the session (or the chat), says what came out of it, and gives a check someone else could repeat: which file, which number, compared with what. "Not yet checked" tells the next group what not to trust yet.

::step
do: Entries that are not enough.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p07/blob/main/AI_LOG.md
- path: earthsys115-w27-p07 > AI_LOG.md
- area: **How we checked it:** looked right
- area: **How we checked it:** asked Claude to double-check
- area: **How we checked it:** (blank)
- small: None of these says what was compared with what.

"Looked right" and "asked the AI to double-check" are not checks: the first says nothing a reader can repeat, and the second has the tool grading itself. A blank check counts as unchecked.

You do not need an entry for a typo, a color or a renamed file.

## How your group sees the work, and picks it up

::step
do: See what a groupmate did.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p07/commits/main
- h: Commits
- small: {commit} Commits on Feb 25, 2027
- *text: **Add county totals script, checked against state total**
- small: maya-k committed 2 hours ago
- text: **Draft rooftop-by-county chart**
- small: jordan-l committed yesterday

The commit history shows what changed and who changed it. Click a commit to see the exact lines. The session file committed alongside shows what was asked, prompt by prompt.

::step
do: Pick up where they left off.
app: terminal
title: Terminal: claude
- >: (after Fetch origin in GitHub Desktop)
- $: claude
- *>: > Read AI_LOG.md, 4-analysis/results.md and the newest file in ai-log/sessions/. Summarize where the analysis stands, what has been checked, and what is unfinished. Don't change anything yet.

Before you start, fetch your groupmates' work. Then ask your assistant to read the log, the results so far and the latest session record, and to tell you where things stand. Check its summary against the files. Then pick a piece to do.

To avoid two people editing the same file at once, say in your group's channel which file you are taking.

::step
do: Leave it ready for the next person.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p07/blob/main/4-analysis/HANDOFF.md
- path: earthsys115-w27-p07 > 4-analysis > HANDOFF.md
- *area: ## What we did // county totals (checked), rooftop chart (draft) // ## What is solid // county totals: match the raw file and LA's published figure // ## Not finished // chart labels; the 212 rows with no county // ## Open questions // should parking lots count as rooftops?

At the end of a work session, commit and push, and update `HANDOFF.md` in the phase folder if anything important changed. The next person, in your group today or the next group next week, starts there.
