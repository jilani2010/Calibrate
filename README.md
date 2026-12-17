# Calibrate 🪐

A mental math game built around short, ten-question space missions. Fly to five planets, practice one skill at a time or let Nova choose a mix.

## [Play Calibrate](https://jilani2010.github.io/Calibrate/)

Download [index.html](index.html) using GitHub’s **Download raw file** button and open it in a modern browser. No installation, network connection or API key required.

- Tap an answer or press **A–D**. Review the solution before continuing.
- Choose arithmetic, products and division, percentages, algebra or sequences.
- Get 10 XP for a correct answer and up to 10 extra for a streak. Assisted answers earn 5 XP.
- Finish two missions for the daily goal of 20 questions. Review missed problems at touchdown.

## How Nova learns

An online logistic model estimates skill separately for each topic. After each question it updates the estimate using the difference between predicted and observed success. Assisted answers receive partial credit in the model. Four difficulty levels control number ranges and patterns. Adaptive mix favors weaker or less practiced skills while introducing random variation.

Hints and worked examples come from the problem generator. There is no chatbot or remote inference service. XP, skill estimates and totals stay in browser storage when available. Reloading starts a fresh flight. Changing devices or clearing storage can lose progress.

## Development

The game uses inline SVG, CSS and JavaScript in a single file. Run `node test.cjs` for randomized math and simulated gameplay checks. No packages are required.
