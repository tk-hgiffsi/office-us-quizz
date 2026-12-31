# Iva's Office Quiz

A dependency-free, single-player browser game built around **The Office (US)**. Each round shows a quote and four character choices. The deck starts with iconic lines and quickly moves into deep cuts.

## Play

Open `index.html` in a browser. No build step or install is needed.

To serve it locally instead:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8000`.

## Game rules

- 10 questions with four shuffled answer choices each
- 3 lives; a wrong answer costs one life
- Harder questions and answer streaks earn more points
- Final rank based on correct answers
- Keyboard controls: `1`–`4` or `A`–`D` to answer, `Enter` for the next question

## Verify

```sh
npm run check
npm test
```

The tests use Node's built-in test runner and require no packages.
