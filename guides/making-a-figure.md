---
title: Make a figure that makes its point
dek: A good figure lets someone get your main result in a few seconds, without reading the text around it. Decide the point first, then build the figure to carry it.
time: 15 minutes to read
when: Lecture 8.2 (Thurs Feb 25), Phase 3 (figure sketches in the plan), Phase 4: Analysis, and Phase 5: Story
status: draft
type: research
---

A figure communicates quantitative information in ways that text alone cannot. To do that it needs to be three things:

- **Understandable.** A viewer gets the main message quickly.
- **Attractive.** People read, use and pass on work whose figures draw them in.
- **Information dense.** Space is tight, so every mark should carry something.

Understandable comes first. The steps below are in the order to work through them.

For the mechanics (where figure scripts live in your repository, and how to make them with an AI assistant) see the technical guide [Work on your project with an AI assistant](guide.html?g=working-with-ai).

## First: what is the point? {Phase 3 sketches, then Phase 4}

::step
do: Write the message of the figure in one sentence.
url: docs.google.com/document
- h: Figure notes
- *area: Message: north of 38° N, treatment pays on most of the land. South of it, on less than half in most bands. // Evidence: share of land where benefits exceed costs, by latitude band.

Before you plot anything, write down what a viewer should take away. One message per figure, or per panel. A figure can show more than one thing, but at least one needs to be obvious.

If you cannot write the sentence, you are not ready to make the figure. Go back to the results.

::step
do: Sketch it on paper.
photo: images/figure-sketch.jpg
alt: A hand-drawn sketch of a four-panel figure with axes, units, labeled lines and short notes on what each panel should show.
caption: A sketch for a figure in a paper from the course instructor's lab: axes, units, which line is which, and the point of each panel, before any code.

Draw the axes, label them with units, and sketch the shapes you expect the data to take. Write the point of each panel beside it.

The sketch is also a check. If the real figure looks very different from what you expected, find out why before you trust it.

## Second: which kind of figure carries it? {Phases 3 and 4}

::step
do: Try several versions, then choose.
url: docs.google.com/document
- h: Figure notes
- *area: Version 1: bars, one per latitude band // Version 2: a map, colored by whether treatment pays // Version 3: one dot per county, against latitude //  // Which one makes the point in five seconds?

The same numbers tell different stories as bars, a map or a dot plot. Make two or three versions and put them side by side as a group.

Ask which one makes the main point in a few seconds, and which still reads on a phone. If the kind of figure cannot emphasize what you want it to, no amount of polish will fix it.

::step
do: Test it on someone who was not in the room.
- *area: The test: show it for 15 seconds, take it away, and ask what it said. // If they cannot say, the figure is not done.

Stretch your empathy. Imagine an intelligent person who is not an expert in your topic, a parent or a friend, looking at the figure. Would they quickly get the meaning?

A second test: if someone took a screenshot of the figure and put it in a slide with no caption, would it still make sense?

## Third: take away what does not help {Phases 4 and 5}

::step
do: Remove everything that does not carry information.
photo: images/latitude-bands.png
alt: A bar chart from the class example story: one bar per latitude band showing the share of land where benefits exceed costs, blue north of 38° N and orange south of it, each bar labeled with its value.
caption: A figure from the class example story. Each bar carries its own number, two colors mark north and south of 38° N, and there is no legend, box or background grid to read around.

Look at each mark on the figure and ask what it tells the viewer. Gridlines, boxes, legends, tick marks, extra decimals and background shading are common things to cut or lighten.

- Label lines and bars directly where you can, instead of a legend.
- Use color for meaning, not decoration: one color for the thing to look at, grey for context.
- Write axis labels in plain words, with units.

::step
do: Add the words that do the interpreting.
- *area: Title: North of 38° N, treatment pays on most of the land // On the figure: a short label on the line that divides the two groups // Below: the source of the data

A title that states the finding does more than one that names the variables. A short label on the feature that matters (here, the 38° N line) saves the viewer from working it out.

Keep the source of the data small and at the bottom.

## Last: make it so it can be made again {Phase 4}

::step
do: Keep the script, and note anything done by hand.
url: github.com/Stanford-EarthSys115/earthsys115-w27-p07/tree/main/4-analysis/figures
- path: earthsys115-w27-p07 > 4-analysis > figures
- file: sketches/ | the paper sketch
- file: drafts/ | the versions you tried
- *file: rooftop_by_county.py | makes the figure
- file: rooftop-by-county.svg | what the script made
- file: README.md | what was changed by hand

Each figure gets its own short script that reads the data and saves the figure, so the next group and the teaching team can see how it was made and make it again.

Finishing touches by hand are fine: placing labels, adding an arrow, tidying the layout. Hand edits change how a figure looks, never what it shows. Do not move a bar, line or point, or retype a number, and note what you changed.

::step
do: Look at it where it will be seen.
- *area: In the story, on a laptop: does it show what the sentence beside it says? // On a phone: can you read every label? // In a slide, from the back of the room: can you read the axis?

Text that is readable on your screen is often too small in a story on a phone or on a slide. Make labels larger than feels necessary.
