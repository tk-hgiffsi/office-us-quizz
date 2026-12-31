# Iva's Office Quiz

A dependency-free, single-player browser game built around **The Office (US)**. Each round shows a quote and four shuffled character choices. Every game starts with iconic lines and quickly moves into deep cuts.

## Play

Open `index.html` in a browser. No build step or install is needed.

To serve it locally instead:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8000`.

## Game rules

- 10 questions per game, randomly selected from a 20-quote bank
- Two questions from each of five difficulty tiers, always played easiest first
- Four shuffled answer choices per question
- 3 lives; a wrong answer costs one life
- Harder questions and answer streaks earn more points
- Final rank, local personal best, and an end-game answer review
- Keyboard controls: `1`–`4` or `A`–`D` to answer, `Enter` for the next question

The personal best is stored only in the browser's local storage. The game also works when storage is unavailable.

## Verify

```sh
npm run check
npm test
```

The tests use Node's built-in test runner and require no packages.
