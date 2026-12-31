const test = require("node:test");
const assert = require("node:assert/strict");
const questions = require("../questions.js");
const { OfficeQuizGame, buildRound, getRank, MAX_LIVES } = require("../game.js");

const testQuestions = questions.slice(0, 10);

function wrongOption(question) {
  return question.options.find((option) => option !== question.answer);
}

test("a new game starts with full lives and no points", () => {
  const game = new OfficeQuizGame(testQuestions);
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
  const game = new OfficeQuizGame(testQuestions, { random: () => 0 });
  const state = game.getState();
  assert.deepEqual([...state.currentQuestion.options].sort(), [...testQuestions[0].options].sort());
  assert.notDeepEqual(state.currentQuestion.options, testQuestions[0].options);
  assert.ok(state.currentQuestion.options.includes(testQuestions[0].answer));
});

test("tiered rounds contain two questions per difficulty in ascending order", () => {
  const round = buildRound(questions, () => 0);
  assert.equal(round.length, 10);
  assert.deepEqual(round.map((question) => question.difficulty), [1, 1, 2, 2, 3, 3, 4, 4, 5, 5]);
  assert.equal(new Set(round.map((question) => question.id)).size, 10);

  for (let difficulty = 1; difficulty <= 5; difficulty += 1) {
    assert.equal(round.filter((question) => question.difficulty === difficulty).length, 2);
  }
});

test("different random sequences produce different rounds", () => {
  const first = buildRound(questions, () => 0).map((question) => question.id);
  const second = buildRound(questions, () => 0.999999).map((question) => question.id);
  assert.notDeepEqual(first, second);
});

test("tiered games use a ten-question round", () => {
  const game = new OfficeQuizGame(questions, { tiered: true, random: () => 0 });
  assert.equal(game.getState().totalQuestions, 10);
  assert.equal(game.getState().currentQuestion.difficulty, 1);
  game.reset();
  assert.equal(game.getState().totalQuestions, 10);
});

test("tiered rounds reject incomplete question banks", () => {
  assert.throws(() => buildRound(testQuestions, () => 0), /Difficulty 4 needs at least two questions/);
});

test("correct answers award difficulty and streak bonuses", () => {
  const game = new OfficeQuizGame(testQuestions);
  const first = game.answer(testQuestions[0].answer);
  assert.equal(first.correct, true);
  assert.equal(first.points, 100);
  assert.equal(game.getState().score, 100);
  game.next();
  const second = game.answer(testQuestions[1].answer);
  assert.equal(second.points, 125);
  assert.equal(game.getState().streak, 2);
  assert.equal(game.getState().bestStreak, 2);
});

test("wrong answers cost a life and reset the streak", () => {
  const game = new OfficeQuizGame(testQuestions);
  game.answer(testQuestions[0].answer);
  game.next();
  const result = game.answer(wrongOption(testQuestions[1]));
  const state = game.getState();
  assert.equal(result.correct, false);
  assert.equal(result.points, 0);
  assert.equal(state.lives, MAX_LIVES - 1);
  assert.equal(state.streak, 0);
  assert.equal(state.score, 100);
});

test("a question cannot be answered twice or skipped", () => {
  const game = new OfficeQuizGame(testQuestions);
  assert.throws(() => game.next(), /Answer the current question first/);
  game.answer(testQuestions[0].answer);
  assert.throws(() => game.answer(testQuestions[0].answer), /Wait for the next question/);
  assert.throws(() => game.answer("Not a character"), /Wait for the next question/);
});

test("invalid options are rejected", () => {
  const game = new OfficeQuizGame(testQuestions);
  assert.throws(() => game.answer("Not a character"), /Choose one of the four/);
  assert.equal(game.getState().status, "playing");
});

test("losing the final life ends the game after feedback", () => {
  const game = new OfficeQuizGame(testQuestions);

  for (let index = 0; index < MAX_LIVES; index += 1) {
    const result = game.answer(wrongOption(testQuestions[index]));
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

test("answering every question completes the quiz and records a review", () => {
  const game = new OfficeQuizGame(testQuestions);

  testQuestions.forEach((question, index) => {
    game.answer(question.answer);
    const state = game.next();
    assert.equal(state.status, index === testQuestions.length - 1 ? "complete" : "playing");
  });

  const state = game.getState();
  assert.equal(state.correctAnswers, testQuestions.length);
  assert.equal(state.answers.length, testQuestions.length);
  assert.equal(state.bestStreak, testQuestions.length);
  assert.ok(state.score > 1000);
  assert.equal(state.currentQuestion, null);
  assert.ok(state.answers.every((answer) => answer.correct && answer.quote && answer.answer));
});

test("reset restores the initial state", () => {
  const game = new OfficeQuizGame(testQuestions);
  game.answer(wrongOption(testQuestions[0]));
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
