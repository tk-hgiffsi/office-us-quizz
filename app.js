(function () {
  const STORAGE_KEY = "iva-office-quiz-best-score";
  const game = new globalThis.OfficeQuiz.OfficeQuizGame(globalThis.OFFICE_QUIZ_QUESTIONS, { tiered: true });
  const screens = {
    start: document.getElementById("start-screen"),
    quiz: document.getElementById("quiz-screen"),
    end: document.getElementById("end-screen")
  };
  const elements = {
    score: document.getElementById("score"),
    lives: document.getElementById("lives"),
    streak: document.getElementById("streak"),
    progress: document.getElementById("progress"),
    progressBar: document.getElementById("progress-bar"),
    difficulty: document.getElementById("difficulty-label"),
    counter: document.getElementById("question-counter"),
    quote: document.getElementById("quote-text"),
    answers: document.getElementById("answers"),
    feedback: document.getElementById("feedback"),
    feedbackTitle: document.getElementById("feedback-title"),
    feedbackText: document.getElementById("feedback-text"),
    feedbackNote: document.getElementById("feedback-note"),
    next: document.getElementById("next-button"),
    endKicker: document.getElementById("end-kicker"),
    endTitle: document.getElementById("end-title"),
    endMessage: document.getElementById("end-message"),
    finalScore: document.getElementById("final-score"),
    finalCorrect: document.getElementById("final-correct"),
    finalStreak: document.getElementById("final-streak"),
    finalAccuracy: document.getElementById("final-accuracy"),
    bestScoreStart: document.getElementById("best-score-start"),
    bestScoreStartValue: document.getElementById("best-score-start-value"),
    bestScoreEnd: document.getElementById("best-score-end"),
    newBest: document.getElementById("new-best"),
    playAgain: document.getElementById("play-again-button"),
    reviewToggle: document.getElementById("review-toggle"),
    answerReview: document.getElementById("answer-review"),
    reviewList: document.getElementById("review-list")
  };

  function readBestScore() {
    try {
      const stored = Number.parseInt(globalThis.localStorage.getItem(STORAGE_KEY), 10);
      return Number.isFinite(stored) && stored > 0 ? stored : 0;
    } catch {
      return 0;
    }
  }

  function storeBestScore(score) {
    try {
      globalThis.localStorage.setItem(STORAGE_KEY, String(score));
    } catch {
      return;
    }
  }

  let bestScore = readBestScore();

  function updateBestScoreDisplays() {
    const formatted = bestScore.toLocaleString("en-US");
    elements.bestScoreStart.hidden = bestScore === 0;
    elements.bestScoreStartValue.textContent = formatted;
    elements.bestScoreEnd.textContent = formatted;
  }

  function showScreen(name) {
    Object.entries(screens).forEach(([screenName, screen]) => {
      screen.hidden = screenName !== name;
    });
  }

  function updateHud(state) {
    elements.score.textContent = state.score.toLocaleString("en-US");
    elements.lives.textContent = "♥".repeat(state.lives) + "♡".repeat(state.maxLives - state.lives);
    elements.lives.setAttribute("aria-label", `${state.lives} ${state.lives === 1 ? "life" : "lives"} remaining`);
    elements.streak.textContent = state.streak;
    elements.counter.textContent = `QUESTION ${state.questionNumber} / ${state.totalQuestions}`;
    elements.progress.setAttribute("aria-valuemax", state.totalQuestions);
    elements.progress.setAttribute("aria-valuenow", state.questionNumber);
    elements.progressBar.style.width = `${(state.questionNumber / state.totalQuestions) * 100}%`;
  }

  function renderQuestion() {
    const state = game.getState();
    const question = state.currentQuestion;
    updateHud(state);
    elements.difficulty.textContent = question.tier.toUpperCase();
    elements.quote.textContent = question.quote;
    elements.answers.replaceChildren();
    elements.feedback.hidden = true;
    elements.answers.hidden = false;

    question.options.forEach((option, index) => {
      const button = document.createElement("button");
      const key = document.createElement("span");
      const label = document.createElement("span");
      button.type = "button";
      button.className = "answer-button";
      button.dataset.answer = option;
      key.className = "answer-key";
      key.textContent = String.fromCharCode(65 + index);
      key.setAttribute("aria-hidden", "true");
      label.textContent = option;
      button.append(key, label);
      button.addEventListener("click", () => handleAnswer(option));
      elements.answers.append(button);
    });

    elements.quote.focus({ preventScroll: true });
  }

  function handleAnswer(selected) {
    if (game.getState().status !== "playing") {
      return;
    }

    const result = game.answer(selected);
    const state = game.getState();
    updateHud(state);

    elements.answers.querySelectorAll(".answer-button").forEach((button) => {
      const option = button.dataset.answer;
      button.disabled = true;

      if (option === result.answer) {
        button.classList.add("is-correct");
      } else if (option === result.selected) {
        button.classList.add("is-wrong");
      } else {
        button.classList.add("is-dimmed");
      }
    });

    elements.feedback.className = `feedback ${result.correct ? "is-correct" : "is-wrong"}`;
    elements.feedbackTitle.textContent = result.correct ? (state.streak >= 3 ? "On a roll!" : "Correct!") : "Not quite.";
    elements.feedbackText.textContent = result.correct
      ? `${result.answer} · +${result.points} points`
      : `It was ${result.answer}. You lose one life.`;
    elements.feedbackNote.textContent = result.note;
    elements.next.textContent = state.lives === 0 || state.questionNumber === state.totalQuestions
      ? "See results →"
      : "Next quote →";
    elements.feedback.hidden = false;
    elements.next.focus({ preventScroll: true });
  }

  function buildReview(answers) {
    elements.reviewList.replaceChildren();

    answers.forEach((answer) => {
      const item = document.createElement("li");
      const quote = document.createElement("p");
      const result = document.createElement("p");
      item.className = `review-item ${answer.correct ? "is-correct" : "is-wrong"}`;
      quote.className = "review-quote";
      quote.textContent = `“${answer.quote}”`;
      result.className = "review-result";
      result.textContent = answer.correct
        ? `✓ ${answer.answer}`
        : `✗ You chose ${answer.selected}. Correct answer: ${answer.answer}.`;
      item.append(quote, result);
      elements.reviewList.append(item);
    });
  }

  function showEnd() {
    const state = game.getState();
    const rank = globalThis.OfficeQuiz.getRank(state.correctAnswers, state.totalQuestions);
    const accuracy = Math.round((state.correctAnswers / state.totalQuestions) * 100);
    const isNewBest = state.score > bestScore;

    if (isNewBest) {
      bestScore = state.score;
      storeBestScore(bestScore);
    }

    elements.endKicker.textContent = state.status === "gameover" ? "GAME OVER" : "QUIZ COMPLETE";
    elements.endTitle.textContent = rank.title;
    elements.endMessage.textContent = state.status === "gameover"
      ? `You ran out of lives. ${rank.message}`
      : rank.message;
    elements.finalScore.textContent = state.score.toLocaleString("en-US");
    elements.finalCorrect.textContent = `${state.correctAnswers} / ${state.totalQuestions}`;
    elements.finalStreak.textContent = state.bestStreak;
    elements.finalAccuracy.textContent = `${accuracy}%`;
    elements.newBest.hidden = !isNewBest;
    updateBestScoreDisplays();
    buildReview(state.answers);
    elements.answerReview.hidden = true;
    elements.reviewToggle.setAttribute("aria-expanded", "false");
    elements.reviewToggle.textContent = "Review answers";
    showScreen("end");
    elements.playAgain.focus({ preventScroll: true });
  }

  function handleNext() {
    const state = game.next();

    if (state.status === "complete" || state.status === "gameover") {
      showEnd();
    } else {
      renderQuestion();
    }
  }

  function startGame() {
    game.reset();
    showScreen("quiz");
    renderQuestion();
  }

  function toggleReview() {
    const opening = elements.answerReview.hidden;
    elements.answerReview.hidden = !opening;
    elements.reviewToggle.setAttribute("aria-expanded", String(opening));
    elements.reviewToggle.textContent = opening ? "Hide review" : "Review answers";
  }

  updateBestScoreDisplays();
  document.getElementById("start-button").addEventListener("click", startGame);
  elements.playAgain.addEventListener("click", startGame);
  elements.next.addEventListener("click", handleNext);
  elements.reviewToggle.addEventListener("click", toggleReview);

  document.addEventListener("keydown", (event) => {
    if (event.repeat || screens.quiz.hidden) {
      return;
    }

    const state = game.getState();

    if (state.status === "answered" && event.key === "Enter") {
      event.preventDefault();
      handleNext();
      return;
    }

    if (state.status !== "playing") {
      return;
    }

    const key = event.key.toLowerCase();
    const numberIndex = ["1", "2", "3", "4"].indexOf(key);
    const letterIndex = ["a", "b", "c", "d"].indexOf(key);
    const index = numberIndex >= 0 ? numberIndex : letterIndex;

    if (index >= 0 && index < state.currentQuestion.options.length) {
      event.preventDefault();
      handleAnswer(state.currentQuestion.options[index]);
    }
  });
})();
