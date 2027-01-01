# Back-of-envelope answer log (Google Sheet)

The exercise pages (`boe.html`) are static pages on the guides site. A static page cannot save anything, so each answer is sent to a small Google Apps Script attached to a Google Sheet in the instructor's Stanford Google account. The sheet is the record: one row per student per exercise (time, exercise, SUNet ID, answers), plus a `participation` tab that counts answers per student per exercise. SUNet IDs stay in the sheet and are never sent back to a page.

One script and one sheet serve every exercise. The questions are defined in `boe/exercises.json`; adding or changing an exercise needs no change in Google. An exercise can have up to six number or multiple-choice parts (columns `a` to `f`) and any number of written parts (stored together in the `text` column, never shown to the class).

Each exercise also gets its own tab (named `1.1`, `1.2`, ...), made when its first answer arrives. Those tabs are live views of the `answers` tab, which is the one place answers are stored: edit or delete rows in `answers`.

## Set up (once, about five minutes)

1. Signed in to Google with your Stanford account, make a new Google Sheet. Name it something like "EarthSys 115 W27 back-of-envelope".
2. In the sheet: Extensions > Apps Script. Delete what is in the editor and paste in all of `Code.gs` from this folder. Save.
3. In the editor's function menu choose `setup` and click Run. Approve the permission prompt (the script asks to edit this spreadsheet). Then open View > Execution log (or "Executions") and copy the line "Instructor key: ...".
4. Click Deploy > New deployment. Type: Web app. Execute as: Me. Who has access: Anyone. Click Deploy and copy the Web app URL (it ends in `/exec`).
5. Put that URL in `boe/exercises.json` as the value of `"api"`, commit and push.

If you later change `Code.gs`, use Deploy > Manage deployments > Edit > Version: New version, so the URL stays the same.

## In class

- Students open the page for the day, enter their SUNet ID and their answers, and see the class's answers once they have submitted. They can change an answer until you close the exercise; the sheet keeps their latest one.
- On any exercise page click "Instructor" at the bottom and enter the key. You can close or reopen the exercise, show the answers to everyone, and open the classroom view for the projector.
- To clear test answers, delete their rows in the `answers` tab.

## Try it without Google

`node tools/boe-dev.js` runs these pages on your own machine against a stand-in for the sheet (instructor key `dev`). It only does so while `"api"` in `exercises.json` is empty.

## Attendance

`attend.html?l=1.2` (linked by the code on the first slide of each lecture) uses the same script and sheet, with no change in Google. A sign-in is stored as exercise `att-1.2`: one row per student per lecture in the `answers` tab, with the time, `here` in column `a`, and the device's network address in the `text` column. The address is looked up in the student's browser (Apps Script cannot see where a request comes from), so treat it as a rough check: it separates campus networks from others, not one room from another. The `participation` tab counts these rows like any exercise. Sign-ins are not closed automatically: the time on each row shows who signed in late or after class.
