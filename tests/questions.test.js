const test = require("node:test");
const assert = require("node:assert/strict");
const questions = require("../questions.js");

test("the deck contains ten unique quotes", () => {
  assert.equal(questions.length, 10);
  assert.equal(new Set(questions.map((question) => question.id)).size, questions.length);
  assert.equal(new Set(questions.map((question) => question.quote)).size, questions.length);
});

test("every question has four unique options and one valid answer", () => {
  for (const question of questions) {
    assert.equal(question.options.length, 4, question.id);
    assert.equal(new Set(question.options).size, 4, question.id);
    assert.ok(question.options.includes(question.answer), question.id);
    assert.ok(question.quote.length > 0, question.id);
    assert.ok(question.note.length > 0, question.id);
  }
});

test("difficulty rises quickly from warm-up to final boss", () => {
  assert.equal(questions[0].difficulty, 1);
  assert.equal(questions[questions.length - 1].difficulty, 5);

  for (let index = 1; index < questions.length; index += 1) {
    assert.ok(questions[index].difficulty >= questions[index - 1].difficulty);
  }
});
