Day 23: A two-message interaction

[](https://github.com/uliseslargaespada/level1-week5/blob/main/day-23/README.md#day-23-a-two-message-interaction)

Complete this separate page for Assignment 1. Use your own fictional activity and two useful messages.

## Steps

[](https://github.com/uliseslargaespada/level1-week5/blob/main/day-23/README.md#steps)

1. Complete the HTML title and page content in `index.html`.
2. Add a native `button` with `type="button"`, a readable action label, and a unique ID. Add a paragraph with a different unique ID and `aria-live="polite"`. Its initial HTML should contain your first message.
3. Link `script.js` as an external script with `defer` in the HTML head. Keep the `style.css` link and give the page readable spacing and a usable narrow layout.
4. In `script.js`, select your button and paragraph with `document.querySelector`. Declare a Boolean that tracks which message is selected.
5. Define a named function with one Boolean parameter. Use `if/else` to return the correct message string for each state. Returning a value and displaying a value are different jobs.
6. Attach a `click` listener with `addEventListener`. In it, switch the Boolean and assign the message function's returned value to the paragraph's `textContent`.
7. Save all files. Open this `index.html` in a browser, or `/day-23/` in the Codespaces forwarded preview. Do not try to run this DOM script with Node.
8. Predict and test initial text, one activation, and a second activation. The second activation must restore the exact initial message. Test the focused native button with Enter and Space. Inspect the browser Console for errors.
9. Complete [TESTS.md](https://github.com/uliseslargaespada/level1-week5/blob/main/day-23/TESTS.md) and the explanation below. Review Git changes, commit, push, and verify GitHub shows your final files.

## My explanation

[](https://github.com/uliseslargaespada/level1-week5/blob/main/day-23/README.md#my-explanation)

- Fictional activity and why these two messages help a visitor:
  Star Gazing Night is a fictional beginner-friendly activity outside after sunset. The short message tells a visitor what it is, and the long message tells them where and when it meets and what to bring - a blanket and a warm jacket - so they know how to get ready.
- My button ID and paragraph ID: Button id is "details-button". Paragraph id is "activity-message".
- My Boolean variable and what each value means: My Boolean is showDetails. It starts as false, which means show the short summary message. When it is true, it means show the long detailed message.
- My function name and the parameter it receives: My function is getStarGazingMessage(isDetailed). It receives a Boolean called isDetailed, and it returns the message string for that state.
- Trace one activation from event to returned message to visible result: When I click the details-button, handleDetailsClick runs. It flips showDetails with !showDetails, then calls getStarGazingMessage(showDetails). That function returns the long message or the short message, and handleDetailsClick puts that returned message into activityMessage.textContent, so the page shows it. The button text also changes to "Show summary" or back to "Show details".
- What `defer` helps with in this page: Defer in the head makes script.js wait until the HTML has loaded before it runs, so document.querySelector can find the button and the paragraph. Without it, the script could run too early and find nothing.
- Any repair, retest, or unfinished part: No repair was needed. I tested the toggle on December 1, 2026 and it passed. Commit, push, and deploy are still to do after this file.

## How I opened the page

[](https://github.com/uliseslargaespada/level1-week5/blob/main/day-23/README.md#how-i-opened-the-page)

I opened day-23/index.html in Brave with Live Server: http://127.0.0.1:5500/day-23/index.html
