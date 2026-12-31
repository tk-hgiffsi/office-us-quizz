const test = require("node:test");
const assert = require("node:assert/strict");
const questions = require("../questions.js");
const { OfficeQuizGame, getRank, MAX_LIVES } = require("../game.js");

function wrongOption(question) {
  return question.options.find((option) => option !== question.answer);
}

test("a new game starts with full lives and no points", () => {
  const game = new OfficeQuizGame(questions);
  const state = game.getState();
  assert.equal(state.status, "playing");
  assert.equal(state.questionNumber, 1);
  assert.equal(state.totalQuestions, 10);
  assert.equal(state.score, 0);
  assert.equal(state.lives, MAX_LIVES);
  assert.equal(state.streak, 0);
  assert.equal(state.currentQuestion.options.length, 4);
  assert.equal("answer" in state.currentQuestion, false);
});

test("answer choices are shuffled without losing or adding options", () => {
  const game = new OfficeQuizGame(questions, { random: () => 0 });
  const state = game.getState();
  assert.deepEqual([...state.currentQuestion.options].sort(), [...questions[0].options].sort());
  assert.notDeepEqual(state.currentQuestion.options, questions[0].options);
  assert.equal(state.currentQuestion.options.at(-1), questions[0].answer);
});

test("correct answers award difficulty and streak bonuses", () => {
  const game = new OfficeQuizGame(questions);
  const first = game.answer(questions[0].answer);
  assert.equal(first.correct, true);
  assert.equal(first.points, 100);
  assert.equal(game.getState().score, 100);
  game.next();
  const second = game.answer(questions[1].answer);
  assert.equal(second.points, 125);
  assert.equal(game.getState().streak, 2);
  assert.equal(game.getState().bestStreak, 2);
});

test("wrong answers cost a life and reset the streak", () => {
  const game = new OfficeQuizGame(questions);
  game.answer(questions[0].answer);
  game.next();
  const result = game.answer(wrongOption(questions[1]));
  const state = game.getState();
  assert.equal(result.correct, false);
  assert.equal(result.points, 0);
  assert.equal(state.lives, MAX_LIVES - 1);
  assert.equal(state.streak, 0);
  assert.equal(state.score, 100);
});

test("a question cannot be answered twice or skipped", () => {
  const game = new OfficeQuizGame(questions);
  assert.throws(() => game.next(), /Answer the current question first/);
  game.answer(questions[0].answer);
  assert.throws(() => game.answer(questions[0].answer), /Wait for the next question/);
  assert.throws(() => game.answer("Not a character"), /Wait for the next question/);
});

test("invalid options are rejected", () => {
  const game = new OfficeQuizGame(questions);
  assert.throws(() => game.answer("Not a character"), /Choose one of the four/);
  assert.equal(game.getState().status, "playing");
});

test("losing the final life ends the game after feedback", () => {
  const game = new OfficeQuizGame(questions);

  for (let index = 0; index < MAX_LIVES; index += 1) {
    const result = game.answer(wrongOption(questions[index]));
    assert.equal(result.correct, false);
    assert.equal(game.getState().status, "answered");
    const state = game.next();
    if (index < MAX_LIVES - 1) {
      assert.equal(state.status, "playing");
    }
  }

  assert.equal(game.getState().status, "gameover");
  assert.equal(game.getState().lives, 0);
  assert.equal(game.getState().answers.length, MAX_LIVES);
});

test("answering every question completes the quiz", () => {
  const game = new OfficeQuizGame(questions);

  questions.forEach((question, index) => {
    game.answer(question.answer);
    const state = game.next();
    assert.equal(state.status, index === questions.length - 1 ? "complete" : "playing");
  });

  const state = game.getState();
  assert.equal(state.correctAnswers, questions.length);
  assert.equal(state.answers.length, questions.length);
  assert.equal(state.bestStreak, questions.length);
  assert.ok(state.score > 1000);
  assert.equal(state.currentQuestion, null);
});

test("reset restores the initial state", () => {
  const game = new OfficeQuizGame(questions);
  game.answer(wrongOption(questions[0]));
  game.next();
  game.reset();
  assert.equal(game.getState().questionNumber, 1);
  assert.equal(game.getState().score, 0);
  assert.equal(game.getState().lives, MAX_LIVES);
  assert.equal(game.getState().answers.length, 0);
});

test("ranks cover perfect, strong, mixed, and low scores", () => {
  assert.equal(getRank(10, 10).title, "Regional legend");
  assert.equal(getRank(8, 10).title, "Assistant to the champion");
  assert.equal(getRank(6, 10).title, "Solid salesperson");
  assert.equal(getRank(4, 10).title, "Paper pusher");
  assert.equal(getRank(2, 10).title, "Temporary intern");
});
