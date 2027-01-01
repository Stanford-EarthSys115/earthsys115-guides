# EarthSys 115 guides

Scrolling step-by-step guides for EarthSys 115 (Winter 2027), in three groups set by `type:` in each guide's settings: `research` (how to think about a question, figures, writing, presenting), `activity` (in-class and section activities), and `technical` (GitHub, the project repositories, AI assistants through Stanford). Each guide is one Markdown file in `guides/`, shown by `guide.html?g=<file name>`. The index page is `index.html`.

The page reuses the class story design system (`css/design.css`, copied from the project template), so the guides look like the stories students will make.

## Editing a guide

Each guide starts with settings between `---` lines (`title`, `dek`, `time`, `when` (what lecture, section or phase the guide goes with), `type`, `status: draft` to show the draft banner, and `logos: github` to show the GitHub mark beside the lab symbol). The lab symbol (`images/lab-mark.svg`, from the lab website) appears on every guide; the GitHub mark (`images/github-mark.svg`) comes from GitHub's own icon set, Primer Octicons. Then:

- `## Heading` starts a new section. Text before the first step of a section is ordinary prose.
- `## Heading {Phase 4}` adds a "For Phase 4" line under the heading and beside it in the guide's contents list. Use it to say which phase or assignment a section is for. A guide with three or more headings gets a contents list at the top, and each heading can be linked to (`guide.html?g=writing#first-outline`).
- The "By phase" list at the top of `index.html` is written by hand. When a guide or section is added, renamed or retagged, update it there too.
- `::step` starts a step. The lines right after it, up to the first blank line, describe the step and its sketched screen. After the blank line comes the step's text.

Settings for a step:

| Line | What it does |
|---|---|
| `do: Open your settings.` | The bold one-line action at the top of the step |
| `url: github.com/settings` | The address shown in the sketched browser |
| `app: terminal` and `title: ...` | Draw a terminal window instead of a browser |
| `caption: ...` | A small caption under the sketch |

Then one line for each thing on the sketched screen, starting with `- `. Put `*` before the kind to highlight that item as the thing to click (for example `- *primary: Continue`). Kinds:

| Kind | Draws |
|---|---|
| `h` | A heading |
| `logo: consensus \| Consensus` | A product logo (`images/consensus-mark.svg`) beside its name |
| `text`, `small` | A line of text, normal or small |
| `input: Label = value` | A labeled text box |
| `area: line one // line two` | A larger text box |
| `button`, `primary`, `danger` | A button: plain, green, or red |
| `buttons: One \| *Two` | A row of buttons; `*` highlights one |
| `tabs: Code \| *Settings` | A row of tabs; `*` marks the current one, `!` the current one highlighted as the thing to click |
| `{pencil}` | A GitHub icon (Octicons): pencil, history, plus, copy, download, caret, more, folder, file, branch, pr, commit |
| `path: repo > folder > file` | A breadcrumb |
| `file: name \| note` | A file or folder row (a folder if the name ends in `/`) |
| `radio`, `check` | A radio choice or a ticked item |
| `menu`, `banner`, `code`, `link` | A menu item, a notice, monospace text, a link |
| `$: command` and `>: output` | Terminal lines |

A step with no screen lines keeps the previous step's sketch. Step text supports `**bold**`, `` `code` ``, `[links](url)` and `- ` lists.

## Previewing

The page loads the Markdown file with `fetch`, which browsers only allow from a web address. In a terminal, from this folder:

    python3 -m http.server 8000

Then open http://localhost:8000.

## Test drive

See `TEST_DRIVE.md` for what the teaching team should check before the guides go to students.
