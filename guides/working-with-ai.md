---
title: Work on your project with an AI assistant
dek: Three ways to work, depending on how much code you want to write yourself, and what every way has in common: the work lands in the repository, it is checked, and your group can pick it up.
time: 20 minutes to read
when: Lecture 7.2 (Thurs Feb 18), and Phases 2 to 5 of the project
status: draft
type: technical
logos: claude/openai
---

There is no single right way to use an AI assistant on your project, and people in the same group can work differently. Pick the style below that fits you. Whichever you choose, three things stay the same:

- **The work ends up in the repository.** Code in `4-analysis/code/`, data in `4-analysis/data/`, figures and the scripts that make them in `4-analysis/figures/`, the outline in `OUTLINE.md`, text in `story.md` and `METHODS.md`. Nothing that matters lives only in a chat window or on your laptop.
- **You check it, and say how.** Every number, chart and claim an assistant gives you gets checked, and the check goes in `AI_LOG.md`.
- **Your group can see it.** Commits show what changed, session records in `ai-log/sessions/` show what was asked, and `AI_LOG.md` and `HANDOFF.md` say what to trust and what is left.

The three styles:

- **You write the code** (Python, R or MATLAB), and the assistant explains, answers questions and reviews. Best if you can code, or want to learn.
- **The assistant writes the code, from your terminal** (Claude Code or Codex). You describe each step, read what it proposes, run it and check it. This is how most of the class will work.
- **Everything in the browser** (the Claude or ChatGPT chat app). Nothing to install, but more copying by hand, and nothing is recorded for you.

## If you write the code yourself {Phase 4}

::step
do: Pick an editor, and open the whole project folder in it.
app: terminal
title: VS Code: terminal, in the project folder
- $: python3 4-analysis/code/area_by_county.py
- *>: Wrote 4-analysis/data/area_by_county.csv (58 rows)

Any editor works. If you have no favorite, use Python in [VS Code](https://code.visualstudio.com), which is free and the same on Mac and Windows. Install its Python extension, then choose **File > Open Folder** and pick your project folder, so every path in your code starts from the top of the repository.

- **Already know R or MATLAB?** Stay with it. RStudio (free) is the usual editor for R.
- **Run code from the project folder.** VS Code has a terminal built in (**Terminal > New Terminal**), which is also where Claude Code or Codex would start if you want a review later.
- **Avoid Google Colab for project work.** The notebook and data sit in your Google Drive, not in the repository, so your group and the next one cannot run them. If you do use it, download the notebook and the results into `4-analysis/` and commit them.

::step
do: Write down the packages your code needs.
app: terminal
title: 4-analysis/code/requirements.txt
- >: pandas
- >: matplotlib
- *>: geopandas

In Python, install a package with `python3 -m pip install pandas`, and add its name to `4-analysis/code/requirements.txt`, one per line. The next group then installs everything at once with `python3 -m pip install -r 4-analysis/code/requirements.txt`. In R or MATLAB, list the packages or toolboxes in a comment at the top of each script.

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

MATLAB works fine for the analysis (Stanford has a license). Keep the `.m` files in `4-analysis/code/`, and save the results the story needs in `4-analysis/data/`, so the next group can use them without MATLAB. Figures made in MATLAB can go in the story too: see *Making figures* below.

The same goes for R: the code in `code/`, the results in `data/`.

::step
do: Explored in a notebook? Finish in a script.
app: terminal
title: Terminal, in the project folder
- >: 4-analysis/code/explore.ipynb          where you tried things
- *>: 4-analysis/code/area_by_county.py      what makes the result
- $: python3 4-analysis/code/area_by_county.py

Notebooks (Jupyter, in VS Code or on their own) are good for exploring. They are hard to review on GitHub, and cells run out of order can give a result nobody can reproduce. Once a calculation or figure is final, move it into a plain script that runs from top to bottom, and check that the script gives the same numbers. Commit the notebook too if it helps the next group see what you tried.

::step
do: Before you commit, ask for a review.
app: terminal
title: Terminal: claude
- $: claude
- *>: > Review 4-analysis/code/area_by_county.py for mistakes. Don't change anything. List problems, most serious first, and say how I could test each one.
- >: 1. Line 14 drops rows with a missing county. 212 of 9,840 rows...

Starting Claude Code or Codex in the project folder just to review your code is a good habit, and this session is recorded. Ask it not to change anything, then fix what you agree with yourself.

## If the assistant writes the code, from your terminal {Phase 4}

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

## If you work in the browser {Phases 2 to 5}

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

## Optional: find papers with Consensus {Phase 2}

A chat assistant asked for sources will sometimes give you papers that do not exist. For the literature review, a search tool built on a database of real papers is safer. One free option is [Consensus](https://consensus.app), a search engine over peer-reviewed research. Using it is optional: [Google Scholar](https://scholar.google.com) and the library's search do the same job.

::step
do: Ask your research question in plain words.
url: consensus.app
- logo: consensus | Consensus
- *area: How much can clearing wildfire fuels reduce smoke exposure in California?
- small: Results: papers with authors, year, journal and a link

Type the question the way you would ask a person. Each result is a real paper with its authors, year, journal and a link. Use it for the two jobs of Phase 2: checking whether your question has already been answered, and finding the 10 to 20 sources your project builds on.

- **Open every paper you plan to cite.** A summary on a results page is not the paper. Read at least the abstract and the part you are citing, and check that it says what you think it says.
- **Follow the trail.** The most useful papers are often the ones a good result cites, or the ones that cite it.
- **Log it.** Note in `AI_LOG.md` what you searched for, and which sources you opened and kept.

## Making figures {Phases 4 and 5}

Good figures rarely come out right the first time. Here are three ways to get there, and they work well together: sketch first, try several versions, and finish by hand where it helps.

Whichever you use, one rule holds: **the code that makes each figure goes in the repository**, in `4-analysis/figures/`, so the next group and the teaching team can see how it was made and make it again.

::step
do: Sketch it on paper before you plot anything.
photo: images/figure-sketch.jpg
alt: A hand-drawn sketch of a four-panel figure: two time series with shaded ranges for two scenarios, and two contour plots, with axis labels, units and short notes on what each panel should show.
caption: A sketch for a figure in a paper from the course instructor's lab: axes, units, which line is which, and the point of each panel, before any code.

Decide what the figure has to show before you make it. Draw the axes, label them with units, and sketch the shapes you expect the data to take. One message per panel.

Photograph the sketch and save it in `4-analysis/figures/sketches/`. Then give the photo to your assistant: "Write a script that makes this figure from `data/area_by_county.csv`."

The sketch is also a check. If the real figure looks very different from what you expected, find out why before you trust it.

::step
do: Try several versions, then choose.
app: terminal
title: Terminal: claude
- *>: > Make three versions of the county figure in 4-analysis/figures/drafts/: bars sorted by area, a map, and a dot plot of area per person. Same data and colors in all three.
- >: Wrote drafts/county-bars.png, drafts/county-map.png, drafts/county-dots.png

The same numbers can tell different stories depending on the kind of chart. An assistant makes trying alternatives cheap, so try a few. Put them side by side as a group and ask which one makes the main point clear in five seconds, and which still reads on a phone.

Keep the winner, and note in `HANDOFF.md` what you tried and why you chose it.

::step
do: Make the final version with a script you keep.
app: terminal
title: Terminal: claude
- *>: > Turn the bar version into 4-analysis/figures/rooftop_by_county.py. Say at the top what it reads, what it writes and how to run it. Save SVG and PNG.
- $: python 4-analysis/figures/rooftop_by_county.py
- >: wrote rooftop-by-county.svg and rooftop-by-county.png

Give each figure its own short script, in Python, R or MATLAB, that reads the data and saves the figure. When the data change, run it again. The template has an example: `4-analysis/figures/latitude_bands.py`.

::step
do: Finish it by hand, if that helps.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p07/tree/main/4-analysis/figures
- path: earthsys115-w27-p07 > 4-analysis > figures
- file: sketches/ | the paper sketch
- file: drafts/ | the versions you tried
- file: rooftop_by_county.py | makes the figure
- file: rooftop-by-county.svg | what the script made
- *file: rooftop-by-county-final.svg | labels placed by hand
- file: README.md | what was changed by hand

Some finishing touches are quicker by hand: placing labels, adding an arrow or a note, tidying the layout. Open the SVG in Illustrator, Inkscape (free), Keynote or PowerPoint, and export the result.

- **Hand edits change how a figure looks, never what it shows.** Do not move a bar, line or point, or retype a number.
- Save the edited file next to the original, and write one line in `figures/README.md` saying what you changed by hand.
- If the data change, the script runs again and the hand edits have to be redone. So keep them few.

::step
do: Put it in the story.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p07/blob/main/story.md
- path: earthsys115-w27-p07 > story.md
- *area: :::image // image: 4-analysis/figures/rooftop-by-county-final.png // alt: Bars for each county; Los Angeles has the most rooftop area // title: A few counties hold most of the rooftop area //  // One or two sentences on what the reader should see. // :::

A finished figure goes in with an `:::image` block. Write an `alt:` line describing it for readers who cannot see it.

A chart that **changes as the reader scrolls**, or shows values when tapped, has to be a chart file instead: a small text file in `4-analysis/charts/`. Ask your assistant to copy the template's closest example and point it at your data. The template's `README.md` explains how.

::step
do: Look at it in the story before you commit.
app: terminal
title: Terminal: earthsys115-w27-p07
- *$: python3 -m http.server 8000
- >: Serving HTTP on :: port 8000 ...
- >: Open http://localhost:8000 in your browser

Start a preview with the line shown, and open the page. Check that the figure shows what the sentence beside it says. Then look at it on your phone: text that is readable on a laptop is often too small there, so make labels larger than feels necessary.

## Writing the story {Phase 5}

Writing goes better in two passes: first work out what you want to say, then say it. The first pass is yours; an assistant helps most in the second.

::step
do: Outline first, on paper or in a blank document.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p07/blob/main/OUTLINE.md
- path: earthsys115-w27-p07 > OUTLINE.md
- h: Why was this worth doing?
- small: What does a reader need to know first?
- small: What was not known, and why was it worth knowing?
- small: What did we do?
- small: What did we find? (plainly, numbers first)
- small: What does it mean, or what could it mean?
- *small: Summary (write this last)

Before writing a sentence of the story, answer these questions in short notes, in order. The first three are your opening: why it matters, the background a reader needs, and what was not known and why it was worth knowing. Then a few lines on what you did, what you found, and what it means.

Do it on paper or in a blank document, without an assistant. This is the thinking, and it should be yours. Put it in `OUTLINE.md`, or photograph the page into it. The template's `OUTLINE.md` is the outline behind the example story.

::step
do: State the findings plainly before you interpret them.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p07/blob/main/OUTLINE.md
- path: earthsys115-w27-p07 > OUTLINE.md
- *area: ## What did we find? // 1. Benefits exceed costs on 60 percent of the land studied. // 2. 86 percent of the best tenth lies north of 38° N. //  // ## What does it mean? // Choosing sites this way could multiply what treatment returns.

Write the results first as plain facts, with their numbers, the way someone else would report them. Then, separately, what they mean or could mean, and what they do not tell you.

Keeping the two apart makes it easy for a reader to see which claims rest on the data and which are your reading of it. It also keeps you honest when a result is not what you hoped.

::step
do: Plan the story from the outline.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p07/blob/main/OUTLINE.md
- path: earthsys115-w27-p07 > OUTLINE.md
- *area: Opening paragraphs: why it matters, what was not known // Map, scrolling: what we did, findings 1-3 // "Why the north?": what it means // "What this does not tell you": limits

Decide which part of the story answers each question, and which figure goes with it. Then write, one part at a time.

You can ask an assistant to read your outline and say what a reader would find missing or unclear. Ask it to question the outline, not to rewrite it.

::step
do: Draft each paragraph yourself, then let the assistant tighten it.
url: claude.ai
- h: New chat
- *area: Here is a paragraph from our story and our summary_stats.csv. Tighten the paragraph to about 60 words for a general reader. Keep every number exactly as it is in the CSV. Mark any sentence the CSV does not support.

An assistant is good at making a paragraph shorter and clearer, and bad at knowing what your results mean. Give it the file the numbers come from, ask it to keep every number unchanged and to flag anything unsupported. Then check each number in the new version against the file yourself.

- **Never let it add a citation** you have not opened. Ask it to point out where a citation is needed, and find the source yourself.
- For `METHODS.md`, the same rule: it can tidy what you wrote, not tell you what you did.

::step
do: Last, circle back for the summary, headline and dek.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p07/blob/main/story.md
- path: earthsys115-w27-p07 > story.md
- *area: title: The best places to fight fire before it starts // dek: Clearing wildfire fuels pays for itself on 60 percent of California's fire-prone land. But the biggest returns are packed into a tenth of it, mostly in the north, and the reason is smoke.

When the story is drafted, write a summary of about 150 words at the end of `OUTLINE.md`: a small version of the whole story, a sentence or two for each question. Then cut it down to the headline and the one- or two-sentence dek at the top of `story.md`.

Writing these last means they describe the story you wrote, not the one you planned.

## Writing log entries {Every phase}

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

## How your group sees the work, and picks it up {Every phase}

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
