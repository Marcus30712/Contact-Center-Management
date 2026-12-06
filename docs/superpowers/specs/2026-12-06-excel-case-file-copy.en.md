# Miso's Excel Practice: Case File — English copy

Written 2026-12-06. Follows the approved Korean (`2026-12-06-excel-case-file-copy-ko.md`), in the same format as `2026-11-21-excel-advanced-copy.en.md`. A "Wrong:" line is the feedback for picking that option or chip. All figures are examples.

## Screen wording

| Key | English |
|---|---|
| caseHeading | Case file: one table, start to finish |
| caseNote | Choose which of the functions you've learned to use, and work one situation through from start to finish. |
| caseLocked | Opens when you finish the 5 advanced lessons |
| caseStart | Open the case |
| levelLabel | Level {n} of 5 |
| bonusLabel | Bonus |
| caseQuestionOf | Question {i} of {total} |
| scoreNow | {score} points so far |
| caseResult | {score} of {max} points |
| caseBest | My best score: {score} of {max} points |
| scoreRule | Only questions you get right first time score points. You can still try again after a miss. |
| bonusIntro | From here on it's the bonus. Look at the same table once more, this time for the whole project. |
| caseDone | You've worked the case file through to the end. Now look through your real weekly results in the same order. |
| levelScores | Score by level |
| caseNext | You've finished the advanced lessons too. Now work one table from start to finish in the case file below. |

## Case 1 · Comparing three teams' weekly results

### Table: Three teams' weekly results, 4 weeks (example)

| | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| 1 | Week | Team | Calls | Handle (s) | QA | Absent (days) | New hires |
| 2 | Week 1 | Team A | 2000 | 580000 | 88 | 1 | 0 |
| 3 | Week 1 | Team B | 1900 | 570000 | 86 | 2 | 0 |
| 4 | Week 1 | Team C | 1800 | 531000 | 87 | 1 | 0 |
| 5 | Week 2 | Team A | 2100 | 609000 | 89 | 0 | 0 |
| 6 | Week 2 | Team B | 1900 | 579500 | 85 | 1 | 0 |
| 7 | Week 2 | Team C | 1800 | 540000 | 86 | 2 | 0 |
| 8 | Week 3 | Team A | 2000 | 570000 | 88 | 1 | 0 |
| 9 | Week 3 | Team B | 2000 | 600000 | 84 | 2 | 0 |
| 10 | Week 3 | Team C | 1700 | 561000 | 83 | 1 | 3 |
| 11 | Week 4 | Team A | 2100 | 609000 | 90 | 1 | 0 |
| 12 | Week 4 | Team B | 2000 | 590000 | 86 | 1 | 0 |
| 13 | Week 4 | Team C | 1600 | 560000 | 81 | 2 | 3 |

### Briefing
1. It's 30 minutes before Monday's weekly meeting. The last 4 weeks of results for your three teams, A, B and C, have just arrived. One row is one team's one week.
2. There are two targets (example): average handle time of 300 seconds or less, and QA of 85 or more. Handle (s) is the total handle time the team used that week, so the average is Handle (s) divided by Calls.
3. Before the meeting, find in the table which team went off track from when, and what else changed at that time.

### Level 1 · Reading the table (40 points each)

#### 1-1 · cell
- Question: Tap the cell with Team C's calls in week 4.
- Answer: C13
- Explanation: The row where the week is "Week 4" and the team is "Team C" is row 13. Calls are in column C, so it's C13: 1600 calls.

#### 1-2 · choice
- Question: What does one row of this table mean?
- Options: One team's results for one week · One agent's results for one week · One team's total for 4 weeks
- Answer: One team's results for one week
- Wrong: One agent's results for one week → There's no name column, only a team column. One row holds a whole team's week.
- Wrong: One team's total for 4 weeks → The same team appears four times, one row per week. You work out the totals yourself.
- Explanation: Column A is the week and column B is the team, so one row is one team's one week. To see one team, gather its four rows.

### Level 2 · Gathering by team (60 points each)

#### 2-1 · blank
- Question: Add up all the calls Team C took over the 4 weeks.
- Formula: `=SUMIFS(___, B2:B13, "Team C")`
- Chips: C2:C13 · D2:D13 · F2:F13
- Answer: C2:C13
- Wrong: D2:D13 → Column D is Handle (s). The calls are in column C.
- Wrong: F2:F13 → Column F is Absent (days). The calls are in column C.
- Result: 6900
- Explanation: The range to add comes first. Team C's four rows, 1800 + 1800 + 1700 + 1600, make 6900 calls.

#### 2-2 · build
- Question: Add up Team A's days of absence over the 4 weeks.
- Cards (answer order): `SUMIFS(` · `F2:F13` · `,` · `B2:B13` · `,` · `"Team A"` · `)`
- Decoy cards: `G2:G13`
- Result: 3
- Explanation: Absent (days) is column F. Team A's four rows, 1 + 0 + 1 + 1, make 3 days.

### Level 3 · A team's average handle time (100 points each)

#### 3-1 · build
- Question: Find Team C's average handle time over the 4 weeks in seconds, with no decimals.
- Cards (answer order): `ROUND(` · `SUMIFS(` · `D2:D13` · `,` · `B2:B13` · `,` · `"Team C"` · `)` · `/` · `SUMIFS(` · `C2:C13` · `,` · `B2:B13` · `,` · `"Team C"` · `)` · `,` · `0` · `)`
- Decoy cards: `"Team B"`
- Result: 318
- Explanation: Divide the team's total handle time by its total calls. 2192000 ÷ 6900 is 317.68…, which rounds to 318 seconds, over the 300-second target.

#### 3-2 · choice
- Question: Team C's weekly average handle times are 295, 300, 330 and 350 seconds. Add the four and divide by 4 and you get 318.75 seconds, not the 317.68 from before rounding. Why are they different?
- Options: Calls differ from week to week · ROUND rounded the value · The days of absence were left out
- Answer: Calls differ from week to week
- Wrong: ROUND rounded the value → Compare the values before rounding and they still differ: 317.68 and 318.75.
- Wrong: The days of absence were left out → Absence isn't part of this sum. It uses only Calls and Handle (s).
- Explanation: A plain average of the four values counts a 1600-call week the same as an 1800-call week. Divide total handle time by total calls and a busier week counts for more.

### Level 4 · Judging against the targets (120 points each)

#### 4-1 · build
- Question: Judge whether Team B in week 3 (row 9) met both targets. Show "Met" if average handle time is 300 seconds or less and QA is 85 or more, and "Missed" if not.
- Cards (answer order): `IF(` · `AND(` · `D9` · `/` · `C9` · `<=` · `300` · `,` · `E9` · `>=` · `85` · `)` · `,` · `"Met"` · `,` · `"Missed"` · `)`
- Decoy cards: `OR(`
- Result: Missed
- Explanation: Average handle time is 600000 ÷ 2000, 300 seconds, which meets the target, but QA is 84. Both must hold, so use AND, and the result is "Missed".

#### 4-2 · blank
- Question: Across the three teams, how many rows fell short of the QA target (85 or more)?
- Formula: `=COUNTIFS(E2:E13, ___)`
- Chips: "<85" · "<=85" · ">=85"
- Answer: "<85"
- Wrong: "<=85" → A score of 85 meets the target. This also counts Team B's week 2 at 85 and gives 4.
- Wrong: ">=85" → This condition counts the rows that met the target. It gives 9.
- Result: 3
- Explanation: Three rows are under 85: Team B in week 3 (84), Team C in week 3 (83) and Team C in week 4 (81).

### Level 5 · Narrowing down the cause (180 points each)

#### 5-1 · choice
- Question: To see Team C's QA in week 4 you entered =XLOOKUP("Team C", B2:B13, E2:E13), and it showed 87, not 81. Why?
- Options: It stops at the first matching row · The QA column holds text, not numbers · The range is one row short
- Answer: It stops at the first matching row
- Wrong: The QA column holds text, not numbers → Column E is all numbers. 87 is a real value in column E.
- Wrong: The range is one row short → The range runs all the way to row 13. The catch is that "Team C" is in four rows.
- Explanation: XLOOKUP searches from the top and stops at the first match. "Team C" first appears in row 4 (week 1), so it returns 87. When the value you look for is in several rows, SUMIFS with the week as a second condition is safer.

#### 5-2 · choice
- Question: From week 3, Team C's average handle time went up and its QA went down. At the same time absence stayed at 1 to 2 days and 3 new hires joined. What do you do first, before you meet Team C's TL?
- Options: Split out the new hires and look again · Book retraining for everyone in Team C · Lower Team C's targets for week 4
- Answer: Split out the new hires and look again
- Wrong: Book retraining for everyone in Team C → If the existing agents' results haven't moved, retraining everyone spends the time of people who are doing fine. Split the numbers first.
- Wrong: Lower Team C's targets for week 4 → Change the target before you've checked the cause and you won't know what to fix next week.
- Explanation: What changed in week 3 in this table isn't absence but New hires. To know whether the new hires pulled the team average down, pull the results of the 3 new hires and of the existing agents separately. This table only narrows down the possible causes; you confirm it in the next table.

### Bonus · The manager's view (125 points each, managers only)

#### B-1 · blank
- Question: Add up all the calls the three teams took in week 4.
- Formula: `=SUMIFS(C2:C13, ___, "Week 4")`
- Chips: A2:A13 · B2:B13 · C2:C13
- Answer: A2:A13
- Wrong: B2:B13 → Column B is the team. Look for "Week 4" in column A (Week).
- Wrong: C2:C13 → Column C holds the numbers to add. The text "Week 4" is in column A.
- Result: 5700
- Explanation: Week 4 comes to 5700 calls, the same as week 1 (5700). The total shows no change, but Team C fell from 1800 calls to 1600 and Teams A and B took that many more. The more alike the totals look, the more it pays to split them by team.

#### B-2 · build
- Question: If Team C had used its week 4 handle time (D13) at its week 1 average handle time (D4 ÷ C4), how many calls could it have taken? Drop the decimals.
- Cards (answer order): `INT(` · `D13` · `/` · `(` · `D4` · `/` · `C4` · `)` · `)`
- Decoy cards: `C13`
- Result: 1898
- Explanation: The week 1 average is 531000 ÷ 1800, 295 seconds. 560000 seconds divided by 295 is 1898 calls, about 300 more than the 1600 it took. When average handle time goes up, the same people take that many fewer calls.
