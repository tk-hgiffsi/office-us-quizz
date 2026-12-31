(function (root, factory) {
  const api = factory();

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  root.OfficeQuiz = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const MAX_LIVES = 3;
  const DIFFICULTIES = [1, 2, 3, 4, 5];
  const QUESTIONS_PER_TIER = 2;

  function shuffle(items, random) {
    const result = [...items];

    for (let index = result.length - 1; index > 0; index -= 1) {
      const target = Math.floor(random() * (index + 1));
      [result[index], result[target]] = [result[target], result[index]];
    }

    return result;
  }

  function buildRound(questionBank, random = Math.random) {
    return DIFFICULTIES.flatMap((difficulty) => {
      const tier = questionBank.filter((question) => question.difficulty === difficulty);

      if (tier.length < QUESTIONS_PER_TIER) {
        throw new Error(`Difficulty ${difficulty} needs at least two questions.`);
      }

      return shuffle(tier, random).slice(0, QUESTIONS_PER_TIER);
    });
  }

  function getRank(correctAnswers, totalQuestions) {
    const ratio = totalQuestions > 0 ? correctAnswers / totalQuestions : 0;

    if (ratio === 1) {
      return {
        title: "Regional legend",
        message: "Iva, you knew every line. Michael would like you as his new assistant."
      };
    }

    if (ratio >= 0.8) {
      return {
        title: "Assistant to the champion",
        message: "Sharp work. Even Dwight is impressed. Almost."
      };
    }

    if (ratio >= 0.6) {
      return {
        title: "Solid salesperson",
        message: "You closed the deal. A little more paper pushing and you'll be unstoppable."
      };
    }

    if (ratio >= 0.4) {
      return {
        title: "Paper pusher",
        message: "A respectable shift. The deep cuts fought back."
      };
    }

    return {
      title: "Temporary intern",
      message: "The office has seen worse. Not often, but it has."
    };
  }

  class OfficeQuizGame {
    constructor(questions, options = {}) {
      if (!Array.isArray(questions) || questions.length === 0) {
        throw new TypeError("The quiz needs at least one question.");
      }

      this.questionBank = questions.map((question) => ({
        ...question,
        options: [...question.options]
      }));
      this.random = options.random || Math.random;
      this.maxLives = options.maxLives || MAX_LIVES;
      this.tiered = options.tiered === true;
      this.reset();
    }

    reset() {
      const selectedQuestions = this.tiered ? buildRound(this.questionBank, this.random) : this.questionBank;
      this.questions = selectedQuestions.map((question) => ({
        ...question,
        options: shuffle(question.options, this.random)
      }));
      this.currentIndex = 0;
      this.score = 0;
      this.lives = this.maxLives;
      this.streak = 0;
      this.bestStreak = 0;
      this.correctAnswers = 0;
      this.answers = [];
      this.status = "playing";
      this.lastResult = null;
      return this.getState();
    }

    getState() {
      const question = this.questions[this.currentIndex];

      return {
        status: this.status,
        currentIndex: this.currentIndex,
        questionNumber: Math.min(this.currentIndex + 1, this.questions.length),
        totalQuestions: this.questions.length,
        score: this.score,
        lives: this.lives,
        maxLives: this.maxLives,
        streak: this.streak,
        bestStreak: this.bestStreak,
        correctAnswers: this.correctAnswers,
        currentQuestion: question && this.status !== "complete" && this.status !== "gameover" ? {
          quote: question.quote,
          options: [...question.options],
          difficulty: question.difficulty,
          tier: question.tier
        } : null,
        lastResult: this.lastResult ? { ...this.lastResult } : null,
        answers: this.answers.map((answer) => ({ ...answer }))
      };
    }

    answer(selected) {
      if (this.status !== "playing") {
        throw new Error("Wait for the next question before answering.");
      }

      const question = this.questions[this.currentIndex];

      if (!question.options.includes(selected)) {
        throw new Error("Choose one of the four listed characters.");
      }

      const correct = selected === question.answer;
      let points = 0;

      if (correct) {
        this.correctAnswers += 1;
        this.streak += 1;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
        points = 100 + (question.difficulty - 1) * 50 + (this.streak - 1) * 25;
        this.score += points;
      } else {
        this.lives -= 1;
        this.streak = 0;
      }

      this.lastResult = {
        selected,
        answer: question.answer,
        correct,
        points,
        note: question.note,
        questionNumber: this.currentIndex + 1
      };
      this.answers.push({
        quote: question.quote,
        selected,
        answer: question.answer,
        correct,
        difficulty: question.difficulty
      });
      this.status = "answered";
      return { ...this.lastResult };
    }

    next() {
      if (this.status !== "answered") {
        throw new Error("Answer the current question first.");
      }

      this.lastResult = null;

      if (this.lives <= 0) {
        this.status = "gameover";
      } else if (this.currentIndex === this.questions.length - 1) {
        this.status = "complete";
      } else {
        this.currentIndex += 1;
        this.status = "playing";
      }

      return this.getState();
    }
  }

  return { OfficeQuizGame, buildRound, getRank, MAX_LIVES };
});
