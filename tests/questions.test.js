const test = require("node:test");
const assert = require("node:assert/strict");
const questions = require("../questions.js");

test("the bank contains twenty unique quotes", () => {
  assert.equal(questions.length, 20);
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

test("each difficulty tier has four questions", () => {
  for (let difficulty = 1; difficulty <= 5; difficulty += 1) {
    assert.equal(questions.filter((question) => question.difficulty === difficulty).length, 4);
  }
});

test("the bank is ordered from warm-up to final boss", () => {
  const labels = ["Warm-up", "Office familiar", "Dunderpedia", "Deep cut", "Final boss"];
  assert.equal(questions[0].difficulty, 1);
  assert.equal(questions[questions.length - 1].difficulty, 5);

  questions.forEach((question, index) => {
    assert.equal(question.tier, labels[question.difficulty - 1]);

    if (index > 0) {
      assert.ok(question.difficulty >= questions[index - 1].difficulty);
    }
  });
});
