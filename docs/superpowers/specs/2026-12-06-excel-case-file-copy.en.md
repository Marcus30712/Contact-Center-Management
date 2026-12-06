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
| caseDone | You've worked the case file through to the end. Now look through your real tables in the same order. |
| levelScores | Score by level |
| caseNext | You've finished the advanced lessons too. Now work one table from start to finish in the case file below. |
| caseManagerOnly | Managers only |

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

## Case 2 · Monday morning call surge

### Table: Monday results by hour (example)

| | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| 1 | Hour | Forecast | Offered | Answered | Within 30 s | Staffed | Required |
| 2 | 9:00 | 180 | 240 | 222 | 108 | 20 | 27 |
| 3 | 10:00 | 200 | 260 | 236 | 117 | 21 | 29 |
| 4 | 11:00 | 190 | 220 | 210 | 154 | 22 | 25 |
| 5 | 12:00 | 150 | 150 | 138 | 96 | 14 | 17 |
| 6 | 13:00 | 160 | 160 | 150 | 124 | 17 | 18 |
| 7 | 14:00 | 170 | 165 | 162 | 147 | 20 | 19 |
| 8 | 15:00 | 170 | 168 | 166 | 151 | 20 | 19 |
| 9 | 16:00 | 160 | 158 | 156 | 142 | 20 | 18 |
| 10 | 17:00 | 140 | 139 | 138 | 127 | 18 | 16 |

### Briefing
1. It's Monday evening. This morning the queue backed up badly, and at tomorrow morning's meeting you have to explain what happened. One row is one hour.
2. This center's service level (example) is the calls answered within 30 seconds divided by the calls offered, and the target is 80%. Required is the number of people it would have taken to answer that hour's offered calls on target.
3. Work out from the table which hours broke down, and whether the forecast was off or the staffing was short.

### Level 1 · Reading the table (40 points each)

#### 1-1 · cell
- Question: Tap the cell with the calls that actually came in (Offered) at 10:00.
- Answer: C3
- Explanation: 10:00 is row 3 and Offered is column C, so it's C3: 260 calls. The 200 in B3 is the forecast.

#### 1-2 · choice
- Question: How do you get the calls that hung up unanswered (abandoned calls) from this table?
- Options: Offered − Answered · Forecast − Offered · Answered − Within 30 s
- Answer: Offered − Answered
- Wrong: Forecast − Offered → That difference is how far off the forecast was. It isn't the calls that hung up.
- Wrong: Answered − Within 30 s → That difference is the calls that were answered, but after more than 30 seconds.
- Explanation: Take the answered calls from the offered calls and the unanswered ones are left. At 9:00 that is 240 − 222, 18 calls.

### Level 2 · Adding up the day (60 points each)

#### 2-1 · blank
- Question: Find all the calls that went unanswered over the day (abandoned calls).
- Formula: `=SUM(C2:C10)-SUM(___)`
- Chips: D2:D10 · E2:E10 · B2:B10
- Answer: D2:D10
- Wrong: E2:E10 → Column E is calls answered within 30 seconds. This would count late answers as abandoned too.
- Wrong: B2:B10 → Column B is the forecast. This gives the calls that came in over the forecast.
- Result: 82
- Explanation: 1660 offered minus 1578 answered leaves 82 calls.

#### 2-2 · build
- Question: Find the hour with the most offered calls.
- Cards (answer order): `XLOOKUP(` · `MAX(` · `C2:C10` · `)` · `,` · `C2:C10` · `,` · `A2:A10` · `)`
- Decoy cards: `B2:B10`
- Result: 10:00
- Explanation: The inner MAX finds the largest offered count, 260, and XLOOKUP returns the hour from the row that holds it.

### Level 3 · Service level (100 points each)

#### 3-1 · build
- Question: Show the service level for the whole day as a percentage. TEXT(value, "0%") shows 0.7 as 70%.
- Cards (answer order): `TEXT(` · `SUM(` · `E2:E10` · `)` · `/` · `SUM(` · `C2:C10` · `)` · `,` · `"0%"` · `)`
- Decoy cards: `D2:D10`
- Result: 70%
- Explanation: 1166 calls within 30 seconds divided by 1660 offered is 0.702…, 70%. That is 10 points under the 80% target.

#### 3-2 · choice
- Question: Work the same day out as Within 30 s ÷ Answered and you get 74%. Why does it come out higher than 70%?
- Options: Abandoned calls leave the divisor · It rounds at a different decimal place · The lunch hour is left out of the sum
- Answer: Abandoned calls leave the divisor
- Wrong: It rounds at a different decimal place → Both were rounded at the same place. The divisors differ: 1660 and 1578.
- Wrong: The lunch hour is left out of the sum → Both sums used all nine rows, 9:00 to 17:00.
- Explanation: Divide by answered calls and the 82 unanswered ones vanish from the sum. The more calls you miss, the better the figure looks, so check which one it was divided by first.

### Level 4 · Judging hour by hour (120 points each)

#### 4-1 · build
- Question: Judge whether 13:00 (row 6) met the 80% target. Show "Met" if it did and "Missed" if not.
- Cards (answer order): `IF(` · `E6` · `/` · `C6` · `>=` · `0.8` · `,` · `"Met"` · `,` · `"Missed"` · `)`
- Decoy cards: `D6`
- Result: Missed
- Explanation: 124 ÷ 160 is 0.775, so it's "Missed". Divide by answered calls (D6) and you get 0.83 and "Met", so picking the wrong divisor flips the verdict.

#### 4-2 · blank
- Question: Add up how many people short you were across the four rows 9:00, 10:00, 11:00 and 12:00 (Required − Staffed).
- Formula: `=SUM(G2:G5)-SUM(___)`
- Chips: F2:F5 · F2:F10 · C2:C5
- Answer: F2:F5
- Wrong: F2:F10 → This adds Staffed all the way to 17:00. Use the same four rows as Required.
- Wrong: C2:C5 → Column C is Offered. Staffed is in column F.
- Result: 21
- Explanation: Required, 27 + 29 + 25 + 17 = 98, minus Staffed, 20 + 21 + 22 + 14 = 77, is 21. Across the four rows you were 21 person-hours short (21 times one person working one hour).

### Level 5 · Telling the causes apart (180 points each)

#### 5-1 · choice
- Question: From 9:00 to 11:00, 720 calls were offered against a forecast of 570. Of the possible reasons the morning service level broke down, which one does this table confirm directly?
- Options: More calls came in than forecast · Handle time ran longer than usual · Many people were absent that morning
- Answer: More calls came in than forecast
- Wrong: Handle time ran longer than usual → This table has no handle time. It may be so, but you'd need other data to check.
- Wrong: Many people were absent that morning → The table has Staffed but no planned headcount, so it can't tell you whether absence was the cause.
- Explanation: In the three morning hours, 150 more calls came in than forecast: 26% over. That volume would have been too much even with everyone planned on shift, so look again at the Monday morning forecast first.

#### 5-2 · choice
- Question: At 12:00 offered calls matched the forecast at 150, yet the service level was 64%. Staffed fell from 22 at 11:00 to 14, and Required is 17. What do you change first for next Monday?
- Options: Split lunch into two sittings · Raise the 12:00 call forecast · Lower the 12:00 service level target
- Answer: Split lunch into two sittings
- Wrong: Raise the 12:00 call forecast → At 12:00 the forecast and the offered calls were both 150. It wasn't the forecast that was off, it was the staffing.
- Wrong: Lower the 12:00 service level target → Lower the target and customers wait just as long. Fix the staffing first.
- Explanation: At 12:00 the volume was as forecast, yet 8 people left their seats at once and you were 3 short. The morning's cause is the forecast and 12:00's is the lunch schedule. Even within one day, you only see what to fix by splitting it hour by hour.

### Bonus · The manager's view (125 points each, managers only)

#### B-1 · blank
- Question: From 9:00 to 11:00, how many times the forecast were the offered calls? Give two decimals.
- Formula: `=ROUND(SUM(C2:C4)/SUM(___), 2)`
- Chips: B2:B4 · B2:B10 · C2:C10
- Answer: B2:B4
- Wrong: B2:B10 → This adds the forecast for the whole day. Use the same three rows as Offered.
- Wrong: C2:C10 → Column C is Offered. The forecast is in column B.
- Result: 1.26
- Explanation: 720 ÷ 570 is 1.26 times. Over the whole day it is 1660 ÷ 1520, 1.09 times, which looks like a forecast only 9% off. Judge forecast accuracy hour by hour, not on the day's total.

#### B-2 · build
- Question: If overtime had covered the 21 person-hours you were short across the four rows from 9:00 to 12:00, what would it have cost? Overtime pay is 15,000 won an hour (example).
- Cards (answer order): `(` · `SUM(` · `G2:G5` · `)` · `-` · `SUM(` · `F2:F5` · `)` · `)` · `*` · `15000`
- Decoy cards: `F2:F10`
- Result: 315000
- Explanation: 21 person-hours times 15,000 won is 315,000 won. Weigh that against what missing the service level costs (customers lost, penalty clauses in the contract) when you decide on extra Monday morning staff. The 3 person-hours at 12:00, though, are better fixed by rescheduling lunch than by overtime.

## Case 3 · This month's QA scores

### Table: This month's QA evaluations (example)

| | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| 1 | Agent | Team | Evaluator | Soft skills | Accuracy | Process | Total |
| 2 | Seojun | Team A | Hanbyeol | 36 | 37 | 18 | 91 |
| 3 | Seojun | Team A | Hanbyeol | 35 | 36 | 18 | 89 |
| 4 | Jia | Team A | Hanbyeol | 37 | 36 | 19 | 92 |
| 5 | Jia | Team A | Hanbyeol | 36 | 35 | 18 | 89 |
| 6 | Minho | Team A | Hanbyeol | 36 | 37 | 18 | 91 |
| 7 | Minho | Team A | Jeongwu | 29 | 36 | 18 | 83 |
| 8 | Yuna | Team B | Jeongwu | 28 | 37 | 18 | 83 |
| 9 | Yuna | Team B | Jeongwu | 27 | 36 | 17 | 80 |
| 10 | Taeyun | Team B | Jeongwu | 29 | 37 | 18 | 84 |
| 11 | Taeyun | Team B | Jeongwu | 28 | 35 | 18 | 81 |
| 12 | Sohee | Team B | Jeongwu | 28 | 36 | 17 | 81 |
| 13 | Sohee | Team B | Hanbyeol | 36 | 36 | 18 | 90 |

### Briefing
1. Ahead of the month-end quality meeting, this month's 12 QA evaluations have come in. One row is one evaluation.
2. The total is out of 100: Soft skills 40, Accuracy 40 and Process 20 added together. The target (example) is 85 or more.
3. It has been reported that Team B scores low. Check in the table whether it is a difference between the teams or whether something else is mixed in.

### Level 1 · Reading the table (40 points each)

#### 1-1 · cell
- Question: Tap the cell with the total Jeongwu gave Minho.
- Answer: G7
- Explanation: Minho is in rows 6 and 7, and the row where the evaluator is Jeongwu is row 7. Total is column G, so it's G7: 83.

#### 1-2 · choice
- Question: How is Total (column G) made?
- Options: The sum of the three items · The average of the three items · The highest of the three items
- Answer: The sum of the three items
- Wrong: The average of the three items → The three items in row 2 average 30.3. The total of 91 is 36 + 37 + 18.
- Wrong: The highest of the three items → The highest item in row 2 is Accuracy at 37. The total is 91.
- Explanation: Row 2 adds Soft skills 36, Accuracy 37 and Process 18 to make 91. To see which item the scores split on, you have to look at columns D, E and F separately.

### Level 2 · Team averages (60 points each)

#### 2-1 · blank
- Question: Find Team A's average total to one decimal.
- Formula: `=ROUND(AVERAGEIFS(G2:G13, ___, "Team A"), 1)`
- Chips: B2:B13 · C2:C13 · A2:A13
- Answer: B2:B13
- Wrong: C2:C13 → Column C is the evaluator. The text "Team A" is in column B.
- Wrong: A2:A13 → Column A is the agent's name. The team is in column B.
- Result: 89.2
- Explanation: Team A's six totals add up to 535; divided by 6 that is 89.17, which rounds to 89.2.

#### 2-2 · build
- Question: Find Team B's average total to one decimal.
- Cards (answer order): `ROUND(` · `AVERAGEIFS(` · `G2:G13` · `,` · `B2:B13` · `,` · `"Team B"` · `)` · `,` · `1` · `)`
- Decoy cards: `C2:C13`
- Result: 83.2
- Explanation: Team B's six totals add up to 499; divided by 6 that is 83.17, or 83.2. That is 6 points under Team A and short of the 85 target too.

### Level 3 · Looking again by evaluator (100 points each)

#### 3-1 · build
- Question: Find the average of the totals Jeongwu gave, to one decimal.
- Cards (answer order): `ROUND(` · `AVERAGEIFS(` · `G2:G13` · `,` · `C2:C13` · `,` · `"Jeongwu"` · `)` · `,` · `1` · `)`
- Decoy cards: `B2:B13`
- Result: 82
- Explanation: Jeongwu's six evaluations average 82. Hanbyeol's, worked out the same way, average 90.3: more than 8 points apart.

#### 3-2 · choice
- Question: Team B's average (83.2) is lower than Team A's (89.2). But Jeongwu did 5 of Team B's 6 evaluations, and Hanbyeol did 5 of Team A's 6. How should you read the gap between the teams?
- Options: You can't yet call it a team gap · Team B's soft skills are weaker · Jeongwu's scoring is simply wrong
- Answer: You can't yet call it a team gap
- Wrong: Team B's soft skills are weaker → It may be so, but you can't tell it apart from a gap that comes from having different evaluators.
- Wrong: Jeongwu's scoring is simply wrong → This table can't tell you who is right. It shows only that the two score to different standards.
- Explanation: Team and evaluator overlap almost completely, so you can't separate whether the 6 points come from the team or the evaluator. Look for rows where both evaluators scored the same agent.

### Level 4 · Comparing on the same agent (120 points each)

#### 4-1 · build
- Question: Minho was scored by both Hanbyeol (row 6) and Jeongwu (row 7). Show "Calibrate" if the two totals are 5 points (example) or more apart, and "OK" if not.
- Cards (answer order): `IF(` · `G6` · `-` · `G7` · `>=` · `5` · `,` · `"Calibrate"` · `,` · `"OK"` · `)`
- Decoy cards: `G13`
- Result: Calibrate
- Explanation: It's the same agent, yet the totals are 91 and 83: 8 points apart. Sohee (rows 12 and 13) is 9 points apart too, at 81 and 90, which points to the evaluators working to different standards. Where the same evaluator scored one agent twice, the totals are only 2 to 3 points apart.

#### 4-2 · blank
- Question: Find the average Jeongwu gave for Soft skills, to one decimal.
- Formula: `=ROUND(AVERAGEIFS(___, C2:C13, "Jeongwu"), 1)`
- Chips: D2:D13 · E2:E13 · F2:F13
- Answer: D2:D13
- Wrong: E2:E13 → Column E is Accuracy. Soft skills is column D.
- Wrong: F2:F13 → Column F is Process. Soft skills is column D.
- Result: 28.2
- Explanation: For Soft skills Jeongwu averages 28.2 and Hanbyeol 36.0, nearly 8 points apart. For Accuracy both average 36.2. The gap sits in the Soft skills item alone.

### Level 5 · Before you report (180 points each)

#### 5-1 · choice
- Question: =COUNTIFS(G2:G13, "<85") gives 6. What is that 6 a count of?
- Options: Evaluations under 85 · Agents scoring under 85 · Evaluators under 85
- Answer: Evaluations under 85
- Wrong: Agents scoring under 85 → Yuna and Taeyun are each in two rows. Counted as agents it is four: Minho, Yuna, Taeyun and Sohee.
- Wrong: Evaluators under 85 → There are only two evaluators, Hanbyeol and Jeongwu. The 6 is a count of rows.
- Explanation: One row is one evaluation, so COUNTIFS counts evaluations. Reporting "6 agents under target" would be wrong. Check what the table counts first.

#### 5-2 · choice
- Question: What do you do first, before you ask Team B's TL for a coaching plan?
- Options: Have both evaluators align on the same calls · Retrain everyone in Team B on soft skills · Void all of Jeongwu's evaluations this month
- Answer: Have both evaluators align on the same calls
- Wrong: Retrain everyone in Team B on soft skills → Retrain while the standards still differ and the same gap comes back next month.
- Wrong: Void all of Jeongwu's evaluations this month → You don't know yet whose standard is right. Align the standard before you throw one side out.
- Explanation: The scores split on the Soft skills item, and by evaluator. Calibration comes first: both evaluators listen to the same calls together and agree the standard for Soft skills. If Team B is still low after that, plan the coaching then.

### Bonus · The manager's view (125 points each, managers only)

#### B-1 · blank
- Question: Find the average total for the whole project, to one decimal.
- Formula: `=ROUND(AVERAGE(___), 1)`
- Chips: G2:G13 · D2:D13 · E2:E13
- Answer: G2:G13
- Wrong: D2:D13 → Column D is the Soft skills item alone. Total is column G.
- Wrong: E2:E13 → Column E is the Accuracy item alone. Total is column G.
- Result: 86.2
- Explanation: The overall average is 86.2, over the 85 target. But the 6 evaluations Hanbyeol scored average 90.3 and the 6 Jeongwu scored average 82. The same agent came out 8 to 9 points apart depending on the evaluator, so the number you report to the client clears the target or misses it depending on who did the scoring.

#### B-2 · build
- Question: Count how many of Team A's 6 evaluations Hanbyeol did.
- Cards (answer order): `COUNTIFS(` · `B2:B13` · `,` · `"Team A"` · `,` · `C2:C13` · `,` · `"Hanbyeol"` · `)`
- Decoy cards: `"Jeongwu"`
- Result: 5
- Explanation: Hanbyeol did 5 of Team A's 6 evaluations, and Jeongwu did 5 of Team B's 6. Tie an evaluator to a team and team scores get mixed with the evaluator's standard. Cross-assign evaluators across teams from next month and team scores stop getting mixed with an evaluator's standard. The gap in standards itself is closed by regular calibration.

## Case 4 · This month's attendance and absence

### Table: This month's attendance record (example)

| | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| 1 | ID | Team | Scheduled (days) | Absent (days) | Late (times) | Mon/Fri absent | Tenure (months) |
| 2 | S01 | Team A | 20 | 0 | 0 | 0 | 30 |
| 3 | S02 | Team A | 20 | 1 | 0 | 0 | 18 |
| 4 | S03 | Team A | 20 | 0 | 1 | 0 | 24 |
| 5 | S04 | Team A | 20 | 1 | 0 | 1 | 12 |
| 6 | S05 | Team B | 20 | 1 | 1 | 0 | 20 |
| 7 | S06 | Team B | 20 | 0 | 0 | 0 | 36 |
| 8 | S07 | Team B | 20 | 2 | 0 | 1 | 9 |
| 9 | S08 | Team B | 20 | 0 | 2 | 0 | 15 |
| 10 | S09 | Team C | 20 | 6 | 3 | 5 | 14 |
| 11 | S10 | Team C | 20 | 0 | 0 | 0 | 28 |
| 12 | S11 | Team C | 20 | 1 | 0 | 0 | 22 |
| 13 | S12 | Team C | 10 | 1 | 1 | 0 | 1 |

### Briefing
1. It's the end of the month. This month's attendance record for the 12 agents in your three teams has come in. One row is one agent.
2. The absence rate is Absent (days) divided by Scheduled (days), and this center's limit (example) is 5% or less. Absent (days) counts unplanned absence, not booked leave. Mon/Fri absent is how many of the days absent fell on a Monday or a Friday.
3. Word is that Team C has a lot of absence. Check in the table whether it is the whole team's or someone's in particular.

### Level 1 · Reading the table (40 points each)

#### 1-1 · cell
- Question: Tap the cell with S09's days absent.
- Answer: D10
- Explanation: S09 is in row 10 and Absent (days) is column D, so it's D10: 6 days.

#### 1-2 · choice
- Question: How do you work out one person's absence rate?
- Options: Absent (days) ÷ Scheduled (days) · Absent (days) ÷ Late (times) · Scheduled (days) ÷ Absent (days)
- Answer: Absent (days) ÷ Scheduled (days)
- Wrong: Absent (days) ÷ Late (times) → The number of late arrivals has nothing to do with the absence rate. Divide by the days they were due to work.
- Wrong: Scheduled (days) ÷ Absent (days) → Divide the other way round and you get one absence every so many days. With 0 days absent it can't even be worked out.
- Explanation: It is the share of the days they were due to work that they missed. For S09 that is 6 ÷ 20, 30%.

### Level 2 · Gathering by team (60 points each)

#### 2-1 · blank
- Question: Add up Team C's days absent.
- Formula: `=SUMIFS(___, B2:B13, "Team C")`
- Chips: D2:D13 · E2:E13 · C2:C13
- Answer: D2:D13
- Wrong: E2:E13 → Column E is Late (times). Absent (days) is column D.
- Wrong: C2:C13 → Column C is Scheduled (days). Absent (days) is column D.
- Result: 8
- Explanation: The four people in Team C were absent 6 + 0 + 1 + 1, 8 days.

#### 2-2 · build
- Question: Show Team C's absence rate as a percentage with one decimal. TEXT(value, "0.0%") shows 0.114 as 11.4%.
- Cards (answer order): `TEXT(` · `SUMIFS(` · `D2:D13` · `,` · `B2:B13` · `,` · `"Team C"` · `)` · `/` · `SUMIFS(` · `C2:C13` · `,` · `B2:B13` · `,` · `"Team C"` · `)` · `,` · `"0.0%"` · `)`
- Decoy cards: `"Team A"`
- Result: 11.4%
- Explanation: Team C's 8 days absent divided by its 70 scheduled days is 11.4%. That is more than three times Team A's 2.5% and Team B's 3.8%, and over the 5% limit.

### Level 3 · Seeing whose absence it is (100 points each)

#### 3-1 · build
- Question: How many people in Team C were absent 2 days or more?
- Cards (answer order): `COUNTIFS(` · `B2:B13` · `,` · `"Team C"` · `,` · `D2:D13` · `,` · `">=2"` · `)`
- Decoy cards: `">=1"`
- Result: 1
- Explanation: Only one person in Team C was absent 2 days or more: S09. Of Team C's 8 days absent, 6 are that one person's.

#### 3-2 · choice
- Question: Leave S09 out and Team C's absence rate is 2 ÷ 50, 4%, much like the other teams. How should you read Team C's 11.4%?
- Options: More one person's matter than the team's · Team C's TL is too loose on attendance · Everyone in Team C needs attendance training
- Answer: More one person's matter than the team's
- Wrong: Team C's TL is too loose on attendance → The other three have an absence rate of 4%, much like the other teams. It's hard to call that a team management problem.
- Wrong: Everyone in Team C needs attendance training → 6 of the 8 days absent are one person's. Training everyone spends the time of three people who are fine.
- Explanation: An average gets pulled by one person's large value. When a team average is high, look first at who made it so.

### Level 4 · The days absence falls on (120 points each)

#### 4-1 · build
- Question: Show "Check pattern" if half or more of S09's (row 10) days absent fell on a Monday or Friday, and "OK" if not.
- Cards (answer order): `IF(` · `F10` · `/` · `D10` · `>=` · `0.5` · `,` · `"Check pattern"` · `,` · `"OK"` · `)`
- Decoy cards: `C10`
- Result: Check pattern
- Explanation: 5 of the 6 days absent fell on a Monday or a Friday. 5 ÷ 6 is 0.83, over half, so it's "Check pattern". Monday and Friday are two of five working days, so by chance it would be about 40%.

#### 4-2 · blank
- Question: Put the same formula on S10 (row 11), who had 0 days absent, and it divides by zero and gives an error. Wrap it so that it shows "OK" instead of the error.
- Formula: `=___(IF(F11/D11>=0.5, "Check pattern", "OK"), "OK")`
- Chips: IFERROR · IF · AND
- Answer: IFERROR
- Wrong: IF → IF doesn't catch errors. The inner formula's error comes straight through.
- Wrong: AND → AND only checks whether every condition is true. The error stays.
- Result: OK
- Explanation: 0 ÷ 0 is a #DIV/0! error. IFERROR sets what to show when there is an error. When you fill a ratio formula down a table that includes people with no absence, think first about the rows that divide by zero.

### Level 5 · Deciding the next step (180 points each)

#### 5-1 · choice
- Question: New hire S12 (row 13) has an absence rate of 1 ÷ 10, 10%, level with S07 (2 ÷ 20) as the highest after S09. How should you read it?
- Options: Few scheduled days inflate the rate · A new hire with an attitude problem · Manage it at the same level as S09's
- Answer: Few scheduled days inflate the rate
- Wrong: A new hire with an attitude problem → It was a single day absent. One day is too little to judge attitude on.
- Wrong: Manage it at the same level as S09's → S09 was absent 6 days and S12 1 day. The rates look alike, but the days are far apart.
- Explanation: With only 10 scheduled days, one day missed already makes 10%. S07 is at 10% too, but on 2 days out of 20. A small divisor makes a rate swing a lot, so look at the days alongside the rate.

#### 5-2 · choice
- Question: 5 of S09's 6 days absent fell on a Monday or Friday, and S09 was late 3 times. What do you do first?
- Options: Hear S09 out first, with the TL · Send everyone in Team C a warning · Take S09 off Monday and Friday shifts
- Answer: Hear S09 out first, with the TL
- Wrong: Send everyone in Team C a warning → The other three have done nothing wrong. A warning to everyone lands on the wrong people.
- Wrong: Take S09 off Monday and Friday shifts → Change the schedule without knowing the reason and the same thing may just move to other days.
- Explanation: The numbers only show you a pattern. It may be health or family, so first hear S09 out one to one together with the TL, and then decide on a schedule change or the attendance procedure.

### Bonus · The manager's view (125 points each, managers only)

#### B-1 · blank
- Question: Show the absence rate for all three teams together as a percentage with one decimal.
- Formula: `=TEXT(SUM(D2:D13)/SUM(___), "0.0%")`
- Chips: C2:C13 · E2:E13 · F2:F13
- Answer: C2:C13
- Wrong: E2:E13 → Column E is Late (times). Scheduled (days) is column C.
- Wrong: F2:F13 → Column F is Mon/Fri absent. Scheduled (days) is column C.
- Result: 5.7%
- Explanation: 13 days absent divided by 230 scheduled days is 5.7%. That is over the 5% limit, but 6 of the 13 days are one person's. The answer is different depending on whether it is a team or a person that moves the project's number.

#### B-2 · build
- Question: If 10 people have to be in their seats each day, how many do you need to schedule at this absence rate? Give one decimal.
- Cards (answer order): `ROUND(` · `10` · `/` · `(` · `1` · `-` · `SUM(` · `D2:D13` · `)` · `/` · `SUM(` · `C2:C13` · `)` · `)` · `,` · `1` · `)`
- Decoy cards: `E2:E13`
- Result: 10.6
- Explanation: 10 people divided by (1 − the absence rate) is 10.6, so 11 once rounded up. Absence alone already takes one more person. Absence is only one part of shrinkage: divide by the whole shrinkage (leave, training, coaching and breaks too) to get the real number to schedule.

## Case 5 · Monthly P&L

Audience: managers

### Table: October project P&L, in units of 10,000 won (example)

| | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| 1 | Item | Type | Oct plan | Oct actual | Sep actual | Aug actual | Nature |
| 2 | Call billing | Revenue | 12000 | 11700 | 12100 | 12000 | Variable |
| 3 | Performance bonus | Revenue | 600 | 0 | 600 | 600 | Variable |
| 4 | Base pay | Cost | 8000 | 7800 | 8000 | 8000 | Fixed |
| 5 | Overtime pay | Cost | 300 | 700 | 420 | 310 | Variable |
| 6 | Hiring & training | Cost | 200 | 480 | 260 | 190 | Variable |
| 7 | Facilities & systems | Cost | 1500 | 1500 | 1500 | 1500 | Fixed |
| 8 | Head office overhead | Cost | 900 | 900 | 900 | 900 | Fixed |
| 9 | Other | Cost | 100 | 110 | 95 | 100 | Variable |

### Briefing
1. It's the first week of November. The October P&L report has come in, and profit is far below plan. One row is one P&L item, and amounts are in units of 10,000 won.
2. All figures are examples. Call billing is paid per call handled, and the performance bonus is revenue you receive when the month's contract metrics are met. The Nature column separates items that move straight away with call volume or the month's circumstances (Variable) from items that stay put unless headcount or the contract changes (Fixed).
3. Before you report to head office, find in the table where profit fell and by how much, and what lay behind it.

### Level 1 · Reading the table (40 points each)

#### 1-1 · cell
- Question: Tap the cell with the overtime pay actually paid in October.
- Answer: D5
- Explanation: Overtime pay is row 5 and Oct actual is column D, so it's D5: 700. The plan in C5 was 300.

#### 1-2 · choice
- Question: How do you get a month's profit from this table?
- Options: Total revenue − total cost · Total actual − total plan · Total revenue ÷ total cost
- Answer: Total revenue − total cost
- Wrong: Total actual − total plan → That is the gap from plan. Adding revenue and cost together means nothing.
- Wrong: Total revenue ÷ total cost → Dividing gives a ratio. Profit is an amount, so you subtract.
- Explanation: Take what was spent (rows whose Type is Cost) from what was earned (rows whose Type is Revenue). The October plan is 12600 − 11000, 1600.

### Level 2 · Gathering revenue and cost (60 points each)

#### 2-1 · blank
- Question: Add up October's actual revenue.
- Formula: `=SUMIFS(___, B2:B9, "Revenue")`
- Chips: D2:D9 · C2:C9 · E2:E9
- Answer: D2:D9
- Wrong: C2:C9 → Column C is the October plan. The actual is in column D.
- Wrong: E2:E9 → Column E is the September actual. October's actual is in column D.
- Result: 11700
- Explanation: Call billing of 11700 plus a performance bonus of 0 makes 11700. That is 900 under the plan of 12600.

#### 2-2 · build
- Question: Find October's actual profit.
- Cards (answer order): `SUMIFS(` · `D2:D9` · `,` · `B2:B9` · `,` · `"Revenue"` · `)` · `-` · `SUMIFS(` · `D2:D9` · `,` · `B2:B9` · `,` · `"Cost"` · `)`
- Decoy cards: `C2:C9`
- Result: 210
- Explanation: Revenue of 11700 minus cost of 11490 is 210. That is only 13% of the planned 1600.

### Level 3 · Profit and margin (100 points each)

#### 3-1 · build
- Question: Show October's actual profit margin (profit ÷ revenue) as a percentage with one decimal. Revenue is rows 2–3 and cost is rows 4–9.
- Cards (answer order): `TEXT(` · `(` · `SUM(` · `D2:D3` · `)` · `-` · `SUM(` · `D4:D9` · `)` · `)` · `/` · `SUM(` · `D2:D3` · `)` · `,` · `"0.0%"` · `)`
- Decoy cards: `C2:C3`
- Result: 1.8%
- Explanation: Profit of 210 divided by revenue of 11700 is 1.8%. That is nearly 11 points down from the planned margin of 12.7%.

#### 3-2 · choice
- Question: Profit is 1390 below plan. Yet cost is only 490 above plan. Where did the other 900 come from?
- Options: Revenue came in 900 under plan · Fixed costs came in 900 over plan · Cost was 900 higher than in September
- Answer: Revenue came in 900 under plan
- Wrong: Fixed costs came in 900 over plan → Fixed costs actually fell by 200, from a plan of 10400 to 10200.
- Wrong: Cost was 900 higher than in September → September's cost was 11175, 315 away from October's. And the comparison here is with plan.
- Explanation: Revenue fell 900, from 12600 to 11700: 300 of call billing and 600 of performance bonus. When profit falls it's tempting to look at cost first, but this month the revenue side is the bigger part.

### Level 4 · Looking line by line (120 points each)

#### 4-1 · build
- Question: Show "Check" if actual overtime pay (row 5) is more than 1.5 times (example) its plan, and "OK" if not.
- Cards (answer order): `IF(` · `D5` · `/` · `C5` · `>` · `1.5` · `,` · `"Check"` · `,` · `"OK"` · `)`
- Decoy cards: `E5`
- Result: Check
- Explanation: 700 ÷ 300 is 2.3 times, so it's "Check". Put the same formula on Hiring & training (row 6) and 480 ÷ 200, 2.4 times, gives "Check" too.

#### 4-2 · blank
- Question: Add up only the October actual costs whose Nature is Variable.
- Formula: `=SUMIFS(D2:D9, B2:B9, "Cost", G2:G9, ___)`
- Chips: "Variable" · "Fixed" · "Revenue"
- Answer: "Variable"
- Wrong: "Fixed" → That gives the fixed costs, 10200. The question asks for the variable ones.
- Wrong: "Revenue" → "Revenue" is a word used in Type (column B). It isn't in Nature (column G), so you get 0.
- Result: 1290
- Explanation: Overtime pay 700, Hiring & training 480 and Other 110 add up to 1290. The plan was 600, so it is more than double. Fixed costs actually fell, so the place to look in cost is the variable items.

### Level 5 · Reading the flow (180 points each)

#### 5-1 · choice
- Question: Over three months overtime pay went 310 → 420 → 700 and Hiring & training went 190 → 260 → 480, while Base pay fell from 8000 to 7800. Taken together, what do the three rows suggest happened?
- Options: People left and the gaps are being filled · Contacts rose and more people are being hired · Pay went up and staff costs are rising
- Answer: People left and the gaps are being filled
- Wrong: Contacts rose and more people are being hired → If contacts had risen, call billing would have risen too, but it fell from 12000 to 11700. Base pay fell as well.
- Wrong: Pay went up and staff costs are rising → Base pay fell from 8000 to 7800. What rose was overtime and hiring and training.
- Explanation: Base pay doesn't change while headcount stays the same, so a fall means fewer people. People left, so base pay fell, while overtime for those who stayed and hiring and training for new people rose. Billing fell by the calls that went unanswered, and the missed metrics lost the performance bonus too. Several rows of the P&L trace back to one thing: attrition.

#### 5-2 · choice
- Question: What do you do first to stop the P&L sliding month after month?
- Options: Find why people leave and cut attrition first · Ban overtime starting from this month · Cut hiring and training spend back to the plan
- Answer: Find why people leave and cut attrition first
- Wrong: Ban overtime starting from this month → The empty seats are still empty, so stopping overtime means more unanswered calls and more billing and bonus lost.
- Wrong: Cut hiring and training spend back to the plan → Cut hiring and the empty seats stay empty, so overtime grows further.
- Explanation: Overtime and hiring and training are results; the cause is attrition. Squeeze the result-side costs and other rows get worse. Start with the exit interview records together with the AM, and check which teams and which period the leavers cluster in.

### Bonus · When you report to head office (125 points each, managers only)

#### B-1 · blank
- Question: If the contract metrics had been met in October and the performance bonus had come in as planned, what would profit have been?
- Formula: `=SUM(D2:D3)-SUM(D4:D9)+___`
- Chips: C3 · D3 · C2
- Answer: C3
- Wrong: D3 → D3 is the performance bonus actually received, 0. Adding it leaves 210 as it is.
- Wrong: C2 → C2 is the plan for call billing. The plan for the performance bonus is in C3.
- Result: 810
- Explanation: With the 600 performance bonus, profit would have been 810. Of the 1390 that profit fell, 600 is this one row. Tell head office "we missed the bonus on the metrics" before "costs went up".

#### B-2 · build
- Question: Add up the actual profit for the three months from August to October.
- Cards (answer order): `SUM(` · `D2:F3` · `)` · `-` · `SUM(` · `D4:F9` · `)`
- Decoy cards: `C2:C3`
- Result: 3335
- Explanation: Three months of revenue, 37000, minus cost, 33665, is 3335. If each month were planned like October at 1600, three months would be 4800, and this is about 69% of that. At 1600 in August, 1525 in September and 210 in October it is falling month by month, so report it as a trend, not as one bad month.

## Case 6 · Contract SLA and penalty

Audience: managers

### Table: October service level tracker (example)

| | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| 1 | Period | Status | Offered | Within 30 s | Outage offered | Outage within 30 s | Billing (10,000 won) |
| 2 | Week 1 | Actual | 8000 | 6560 | 0 | 0 | 2800 |
| 3 | Week 2 | Actual | 8200 | 6478 | 0 | 0 | 2870 |
| 4 | Week 3 | Actual | 8400 | 6048 | 1200 | 120 | 2940 |
| 5 | Week 4 | Forecast | 8000 | 6400 | 0 | 0 | 2800 |
| 6 | Week 5 | Forecast | 7400 | 5920 | 0 | 0 | 2590 |

### Briefing
1. The third week of October is over. The AM has put together the results so far and the forecast for the two weeks left. One row is one week.
2. All figures are examples. The contract's service level target is 80% for the month (Within 30 s ÷ Offered), and if you miss it you pay 2% of that month's billing as a penalty. Under this contract, calls that came in during an outage on the client's side can be left out of the calculation if you submit a record and the client accepts it.
3. In week 3 the client's system went down. Find in the table whether you can meet the target at month end, and what to do first.

### Level 1 · Reading the table (40 points each)

#### 1-1 · cell
- Question: Tap the cell with the calls that came in during the client's outage in week 3.
- Answer: E4
- Explanation: Week 3 is row 4 and Outage offered is column E, so it's E4: 1200 calls. Only the 120 in F4 were answered within 30 seconds.

#### 1-2 · choice
- Question: How should you read the numbers in rows whose Status is "Forecast"?
- Options: A forecast for weeks still to come · Actual results from weeks already past · Volume the client has committed to
- Answer: A forecast for weeks still to come
- Wrong: Actual results from weeks already past → The actuals are weeks 1 to 3, where Status is "Actual". Weeks 4 and 5 haven't happened yet.
- Wrong: Volume the client has committed to → It isn't a value the client set; it's a forecast we made. The real figure may differ.
- Explanation: Weeks 4 and 5 are a forecast entered on the assumption of answering at the 80% target. 6400 ÷ 8000 and 5920 ÷ 7400 are both 80%. On a trend of 82%, 79% and 72%, even that is optimistic.

### Level 2 · Results so far (60 points each)

#### 2-1 · blank
- Question: Add up the calls answered within 30 seconds over the three actual weeks.
- Formula: `=SUMIFS(___, B2:B6, "Actual")`
- Chips: D2:D6 · C2:C6 · F2:F6
- Answer: D2:D6
- Wrong: C2:C6 → Column C is Offered. Within 30 s is column D.
- Wrong: F2:F6 → Column F is calls answered within 30 seconds during the outage. The full count is in column D.
- Result: 19086
- Explanation: 6560 + 6478 + 6048 is 19086 calls.

#### 2-2 · build
- Question: Show the service level for the three actual weeks as a percentage with one decimal.
- Cards (answer order): `TEXT(` · `SUMIFS(` · `D2:D6` · `,` · `B2:B6` · `,` · `"Actual"` · `)` · `/` · `SUMIFS(` · `C2:C6` · `,` · `B2:B6` · `,` · `"Actual"` · `)` · `,` · `"0.0%"` · `)`
- Decoy cards: `"Forecast"`
- Result: 77.6%
- Explanation: 19086 ÷ 24600 is 77.6%. That is 2.4 points under the 80% target. Week by week it has come down: 82%, 79%, 72%.

### Level 3 · The month-end forecast (100 points each)

#### 3-1 · build
- Question: Show the month-end service level, if the two weeks left go as forecast, as a percentage with one decimal.
- Cards (answer order): `TEXT(` · `SUM(` · `D2:D6` · `)` · `/` · `SUM(` · `C2:C6` · `)` · `,` · `"0.0%"` · `)`
- Decoy cards: `D2:D4`
- Result: 78.5%
- Explanation: 31406 ÷ 40000 is 78.5%. Even answering the two weeks left at 80%, the month ends under target.

#### 3-2 · choice
- Question: Why does the month still fall short of 80% when the two weeks left are answered at 80%, the same as the target?
- Options: The shortfall from 3 weeks is still there · The two weeks left have fewer offered calls · The outage calls are being counted twice
- Answer: The shortfall from 3 weeks is still there
- Wrong: The two weeks left have fewer offered calls → Lower volume does shrink their effect, but a week answered at 80% can't lift the average above 80%.
- Wrong: The outage calls are being counted twice → The outage calls are in Offered and in Within 30 s once each.
- Explanation: You are at 77.6% so far, so answering the weeks left at exactly 80% puts the month somewhere in between. To make up the shortfall the weeks left have to be above 80%.

### Level 4 · What the rest of the month needs (120 points each)

#### 4-1 · build
- Question: Show "On track" if the month-end forecast is at or above the 80% target, and "At risk" if not.
- Cards (answer order): `IF(` · `SUM(` · `D2:D6` · `)` · `/` · `SUM(` · `C2:C6` · `)` · `>=` · `0.8` · `,` · `"On track"` · `,` · `"At risk"` · `)`
- Decoy cards: `C2:C5`
- Result: At risk
- Explanation: 0.785 is less than 0.8, so it's "At risk". Find this out at month end and there's no time left to act, so run this check every week.

#### 4-2 · blank
- Question: The month's target is 80% of 40000 offered calls: 32000. Find how many calls have to be answered within 30 seconds in the two weeks left.
- Formula: `=32000-SUMIFS(___, B2:B6, "Actual")`
- Chips: D2:D6 · C2:C6 · F2:F6
- Answer: D2:D6
- Wrong: C2:C6 → Column C is Offered. The calls already answered within 30 seconds are in column D.
- Wrong: F2:F6 → Column F holds only the 120 answered during the outage. Everything answered so far is in column D.
- Result: 12914
- Explanation: 32000 minus the 19086 so far leaves 12914 calls. The two weeks left are forecast at 15400 offered calls, so most of them have to be answered within 30 seconds.

### Level 5 · Recalculating for the outage (180 points each)

#### 5-1 · blank
- Question: Take the calls during the client's outage out of both Offered and Within 30 s, and work out the month-end forecast again.
- Formula: `=TEXT((SUM(D2:D6)-SUM(F2:F6))/(SUM(C2:C6)-SUM(___)), "0.0%")`
- Chips: E2:E6 · F2:F6 · D2:D6
- Answer: E2:E6
- Wrong: F2:F6 → Column F is calls answered within 30 seconds during the outage. From Offered you take away Outage offered (column E).
- Wrong: D2:D6 → Column D is all calls within 30 seconds. What comes off Offered is Outage offered (column E).
- Result: 80.6%
- Explanation: With Within 30 s as 31406 − 120 and Offered as 40000 − 1200, it comes to 31286 ÷ 38800, 80.6%. Whether the 1200 outage calls come out decides between a miss and a pass.

#### 5-2 · choice
- Question: Recalculated, it is 80.6%, 0.6 points over target. What do you do first?
- Options: Agree the recalculation using the outage record · Carry on as planned now you're over target · Cut staff for the weeks left now that there's slack
- Answer: Agree the recalculation using the outage record
- Wrong: Carry on as planned now you're over target → 80.6% only exists once the client agrees to leave the outage calls out. Until then it is 78.5%.
- Wrong: Cut staff for the weeks left now that there's slack → The slack is only 0.6 points and nothing is agreed yet. One shaky week and you're under again.
- Explanation: An exclusion only becomes a number with a record and an agreement. Send the client the record of when the outage was and what it affected, agree the recalculation in writing, and keep the staffing for the two weeks left as it is because the margin is thin.

### Bonus · When you tell the client (125 points each, managers only)

#### B-1 · blank
- Question: If the recalculation isn't agreed and the month ends as a miss, what is the penalty? The penalty is 2% of that month's billing.
- Formula: `=ROUND(SUM(___)*0.02, 0)`
- Chips: G2:G6 · G2:G4 · C2:C6
- Answer: G2:G6
- Wrong: G2:G4 → That adds only the three actual weeks of billing. The penalty is charged on the whole month's billing.
- Wrong: C2:C6 → Column C is Offered. Billing is in column G.
- Result: 280
- Explanation: 2% of the month's billing of 14000 is 280, which is 2.8 million won. That much rides on one agreement.

#### B-2 · build
- Question: In case it isn't agreed, show the service level the two weeks left would need, as a percentage with one decimal. The calls to answer are 32000 minus Within 30 s for the three actual weeks (rows 2–4), and the offered calls left are rows 5–6.
- Cards (answer order): `TEXT(` · `(` · `32000` · `-` · `SUM(` · `D2:D4` · `)` · `)` · `/` · `SUM(` · `C5:C6` · `)` · `,` · `"0.0%"` · `)`
- Decoy cards: `C2:C4`
- Result: 83.9%
- Explanation: 12914 ÷ 15400 is 83.9%. The best week this month was 82%, so it is hard to reach without adding hours: overtime, help from another team, or moving training and coaching time. Tell the client now, not at month end, with the forecast and the plan together.

## Case 7 · Six-month staffing plan

Audience: managers

### Table: Six-month staffing plan (example)

| | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| 1 | Month | Required | Start headcount | Expected leavers | New hires placed | End headcount | Start hiring |
| 2 | Nov | 100 | 100 | 4 | 4 | 100 | Sep |
| 3 | Dec | 104 | 100 | 4 | 4 | 100 | Oct |
| 4 | Jan | 112 | 100 | 5 | 4 | 99 | Nov |
| 5 | Feb | 116 | 99 | 5 | 4 | 98 | Dec |
| 6 | Mar | 108 | 98 | 4 | 4 | 98 | Jan |
| 7 | Apr | 96 | 98 | 4 | 4 | 98 | Feb |

### Briefing
1. It's the first week of November. With the winter peak ahead, you're going over the staffing plan for the next six months. One row is one month.
2. All figures are examples. End headcount is Start headcount minus Expected leavers plus New hires placed. Start hiring is the month hiring has to begin for new hires to be placed that month: hiring and training take two months.
3. The current plan only hires as many as leave. Find in the table which months are short and by how many, and when hiring has to start.

### Level 1 · Reading the table (40 points each)

#### 1-1 · cell
- Question: Tap the cell with the people required in February.
- Answer: B5
- Explanation: February is row 5 and Required is column B, so it's B5: 116 people. That is the most of the six months.

#### 1-2 · choice
- Question: How is End headcount worked out?
- Options: Start headcount − leavers + new hires · Start headcount + leavers − new hires · Required − leavers + new hires
- Answer: Start headcount − leavers + new hires
- Wrong: Start headcount + leavers − new hires → Leavers go out and new hires come in. The signs are the wrong way round.
- Wrong: Required − leavers + new hires → Required is how many you need. The people you actually have start from Start headcount.
- Explanation: January is 100 − 5 + 4, 99 people. That value carries over as February's Start headcount.

### Level 2 · Adding up six months (60 points each)

#### 2-1 · blank
- Question: Add up the expected leavers over the six months.
- Formula: `=SUM(___)`
- Chips: D2:D7 · E2:E7 · B2:B7
- Answer: D2:D7
- Wrong: E2:E7 → Column E is New hires placed. Expected leavers is column D.
- Wrong: B2:B7 → Column B is Required. Expected leavers is column D.
- Result: 26
- Explanation: 4 + 4 + 5 + 5 + 4 + 4 is 26 people. A quarter of today's 100 people change within six months.

#### 2-2 · build
- Question: Over the six months, how many more people are expected to leave than new hires are placed?
- Cards (answer order): `SUM(` · `D2:D7` · `)` · `-` · `SUM(` · `E2:E7` · `)`
- Decoy cards: `B2:B7`
- Result: 2
- Explanation: 26 leavers against 24 new hires placed leaves you 2 short. The current plan doesn't even replace everyone who leaves, and it takes no account at all of the rising requirement.

### Level 3 · The shortfall month by month (100 points each)

#### 3-1 · build
- Question: Find the shortfall for February (row 5). Wrap it in MAX so that a month with people to spare gives 0.
- Cards (answer order): `MAX(` · `B5` · `-` · `F5` · `,` · `0` · `)`
- Decoy cards: `C5`
- Result: 18
- Explanation: 116 required minus an End headcount of 98 leaves you 18 short. MAX(…, 0) turns a month where the subtraction is negative, a month with people to spare, into 0.

#### 3-2 · choice
- Question: Work out the six-month shortfall as =SUM(B2:B7)-SUM(F2:F7) and you get 43; work it out month by month and add it up and you get 45. Why the difference?
- Options: April's 2 spare people cut the shortfall · Expected leavers are being taken off twice · November's shortfall has been left out
- Answer: April's 2 spare people cut the shortfall
- Wrong: Expected leavers are being taken off twice → Both sums use End headcount as it stands. Leavers are reflected in End headcount once only.
- Wrong: November's shortfall has been left out → November has 100 required and an End headcount of 100, a shortfall of 0. It goes into both sums the same way.
- Explanation: April has 96 required against an End headcount of 98, so 2 people are spare. Subtract total from total and those 2 look as if they covered another month's shortfall. People spare in April can't take February's calls, so work the shortfall out for each month and then add.

### Level 4 · When to start (120 points each)

#### 4-1 · build
- Question: Show "Add" if February's (row 5) shortfall is more than 10% (example) of Required, and "Hold" if not.
- Cards (answer order): `IF(` · `(` · `B5` · `-` · `F5` · `)` · `/` · `B5` · `>` · `0.1` · `,` · `"Add"` · `,` · `"Hold"` · `)`
- Decoy cards: `0.2`
- Result: Add
- Explanation: 18 ÷ 116 is 15.5%, over 10%, so it's "Add". January gets the same verdict at 13 ÷ 112, 11.6%.

#### 4-2 · blank
- Question: To place new hires on the floor in January, in which month does hiring have to start?
- Formula: `=XLOOKUP("Jan", A2:A7, ___)`
- Chips: G2:G7 · F2:F7 · B2:B7
- Answer: G2:G7
- Wrong: F2:F7 → Column F is End headcount. The month to start hiring is in column G.
- Wrong: B2:B7 → Column B is Required. The month to start hiring is in column G.
- Result: Nov
- Explanation: Hiring and training take two months, so a January placement has to start in November. It is the first week of November now, so this month is the last chance.

### Level 5 · What to decide now (180 points each)

#### 5-1 · choice
- Question: It's the first week of November. Can you cover December's shortfall of 4 with new hires?
- Options: Too late: it had to start in October · Start now and it can be done by December · December has no shortfall, so no need to hire
- Answer: Too late: it had to start in October
- Wrong: Start now and it can be done by December → Hiring and training take two months. Someone you start on now is placed in January at the earliest.
- Wrong: December has no shortfall, so no need to hire → December has 104 required against an End headcount of 100, so it is 4 short.
- Explanation: Hiring for a December placement had to start in October. That has passed, so December's 4 have to be covered by something you can use straight away, such as overtime or help from another team. First separate the months hiring can fix from the ones it can't.

#### 5-2 · choice
- Question: From January to March you are 13, 18 and 10 people short. What do you do first, now?
- Options: Start hiring extra people this month · Hire once the shortfall shows in January · Get through three months on overtime
- Answer: Start hiring extra people this month
- Wrong: Hire once the shortfall shows in January → Start in January and they are placed in March. The busiest months, January and February, go by as they are.
- Wrong: Get through three months on overtime → Cover a shortfall of over 10% in January and February and over 9% in March with overtime for three months running and more people will leave.
- Explanation: Hiring takes two months, so count back from the month you need people and start now. Check the peak volume outlook with the client again, and send head office the number to add together with the start date. People will be spare after the peak, so send the way out as well: stop replacing leavers from March, or hire on fixed-term contracts.

### Bonus · When you ask for more staff (125 points each, managers only)

#### B-1 · blank
- Question: If you add no one and cover the shortfall from January to March with overtime, how many person-months does that take in all?
- Formula: `=SUM(B4:B6)-SUM(___)`
- Chips: F4:F6 · F2:F7 · C4:C6
- Answer: F4:F6
- Wrong: F2:F7 → That adds End headcount for all six months. Use the same three months as Required.
- Wrong: C4:C6 → Column C is Start headcount. Use End headcount (column F), which reflects that month's leavers and new hires.
- Result: 41
- Explanation: 336 person-months required minus 295 of End headcount is 41 person-months. All three months are short, so total minus total gives the same as adding month by month here. That means the people you have working about 14% more for three months running, which overtime alone can hardly carry.

#### B-2 · build
- Question: How many people do you need to hire to cover February's shortfall of 18? Assume 10% (example) drop out during training, and give no decimals.
- Cards (answer order): `ROUND(` · `(` · `B5` · `-` · `F5` · `)` · `/` · `(` · `1` · `-` · `0.1` · `)` · `,` · `0` · `)`
- Decoy cards: `C5`
- Result: 20
- Explanation: 18 people divided by (1 − 0.1) is 20. Hire only the number you need and you're short again once training is over. Here it divides exactly; when it doesn't, round up (ROUNDUP in Excel), not to the nearest, or you'll still be short. Send head office the number to hire and the month to start, not the number you're short.
