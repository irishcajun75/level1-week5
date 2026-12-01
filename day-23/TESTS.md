# Day 23 test record

Record actual observations after testing your own page. If you find a problem, record the repair and repeat the affected check. Leave “Not yet tested” until you really run the check.

| Check                     | Expected behavior                                            | Actual observation                                                                                                                                        | Repair and retest, if needed |
| ------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Initial load/reload       | The first message is visible.                                | Passed - first message "Star Gazing Night: a beginner-friendly activity." was visible.                                                                    | —                            |
| First activation          | The alternate useful message appears.                        | Passed - alternate message "Star Gazing Night meets outside after sunset. Bring a blanket and a warm jacket." appeared, button changed to "Show summary". | —                            |
| Second activation         | The exact first message returns.                             | Passed - exact first message returned, button back to "Show details".                                                                                     | —                            |
| Keyboard Tab              | The button receives visibly indicated focus.                 | Passed - after 1 Tab press, button received visible focus outline.                                                                                        | —                            |
| Keyboard Enter            | The focused button switches the message.                     | Passed - focused button switched to the alternate message.                                                                                                | —                            |
| Keyboard Space            | The focused button switches the message.                     | Passed - focused button switched back to the first message.                                                                                               | —                            |
| Narrow width around 320px | Text and button remain usable without horizontal scrolling.  | Passed - at 320px, text and button fit and were readable, no horizontal scrolling.                                                                        | —                            |
| Browser Console           | Reload and both states produce no uncaught JavaScript error. | Passed - no red errors, Console clean.                                                                                                                    | —                            |

- Date and browser used: December 1, 2026, Brave, Live Server http://127.0.0.1:5500/day-23/index.html
- Exact initial and alternate messages I verified: Exact initial and alternate messages I verified:
  Initial: "Star Gazing Night: a beginner-friendly activity." Alternate: "Star Gazing Night meets outside after sunset. Bring a blanket and a warm jacket."
- One conclusion from these tests: The toggle works by mouse and keyboard, at wide and 320px, with no Console errors.
