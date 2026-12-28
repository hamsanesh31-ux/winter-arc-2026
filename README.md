# Logic Lab

A 20-minute reasoning quiz for Winter Arc 2026. Practise number patterns, directions, deduction and counting. Each question has four choices and a worked explanation.

## Run locally

1. Download the project and extract the ZIP.
2. Keep index.html, questions.js and quiz.js in the same folder.
3. Open index.html in Chrome, Edge or Firefox. No server or package installation is required.
4. Choose Start the quiz. Write each answer in your notebook, then choose A, B, C or D on screen. Use Back to change an answer.
5. Select Finish quiz on question 20, or let the timer expire. Each correct response earns one point. Skipped questions earn zero.

Review missed questions first. For example, if a robot turns left, right and right from east, follow its headings one turn at a time. The result is south.

Answers stay in memory. Refreshing the browser or choosing Try again clears the attempt.

## How it works

- questions.js holds the question, four options, correct index and explanation for each item. Index zero means A.
- quiz.js compares answers with the key and formats seconds as minutes and seconds.
- index.html draws the interface and compares the current time with a fixed deadline. This keeps the timer accurate when a browser delays an update.
- test.js checks the key, scores and timer boundaries. With Node.js installed, run `node test.js` from this directory.

## Credits

OpenAI Codex generated the initial code, question set, explanations and tests for Hamsanesh's Winter Arc practice.
