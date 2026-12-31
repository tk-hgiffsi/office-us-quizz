(function (root) {
  const questions = [
    {
      id: "beyonce",
      quote: "I am Beyoncé, always.",
      answer: "Michael Scott",
      options: ["Michael Scott", "Dwight Schrute", "Jim Halpert", "Andy Bernard"],
      difficulty: 1,
      tier: "Warm-up",
      note: "Michael settles a celebrity comparison with characteristic confidence."
    },
    {
      id: "bears",
      quote: "Fact: Bears eat beets. Bears. Beets. Battlestar Galactica.",
      answer: "Jim Halpert",
      options: ["Jim Halpert", "Dwight Schrute", "Michael Scott", "Kevin Malone"],
      difficulty: 1,
      tier: "Warm-up",
      note: "Jim says it while delivering his Dwight impression in “Product Recall”."
    },
    {
      id: "stitious",
      quote: "I'm not superstitious, but I am a little stitious.",
      answer: "Michael Scott",
      options: ["Michael Scott", "Dwight Schrute", "Stanley Hudson", "Pam Beesly"],
      difficulty: 1,
      tier: "Warm-up",
      note: "A classic piece of Michael Scott logic."
    },
    {
      id: "identity-theft",
      quote: "Identity theft is not a joke, Jim! Millions of families suffered every year.",
      answer: "Dwight Schrute",
      options: ["Dwight Schrute", "Michael Scott", "Toby Flenderson", "Jim Halpert"],
      difficulty: 2,
      tier: "Office familiar",
      note: "Dwight takes identity theft extremely seriously."
    },
    {
      id: "chilis",
      quote: "I feel God in this Chili's tonight.",
      answer: "Pam Beesly",
      options: ["Pam Beesly", "Angela Martin", "Phyllis Vance", "Meredith Palmer"],
      difficulty: 2,
      tier: "Office familiar",
      note: "Pam says it at The Dundies."
    },
    {
      id: "ashton-kutcher",
      quote: "Nope, it's not Ashton Kutcher! It's Kevin Malone! Equally handsome, equally smart.",
      answer: "Kevin Malone",
      options: ["Kevin Malone", "Creed Bratton", "Jim Halpert", "Dwight Schrute"],
      difficulty: 3,
      tier: "Dunderpedia",
      note: "Kevin debuts a very familiar new look."
    },
    {
      id: "cake",
      quote: "If I don't have some cake soon, I might die.",
      answer: "Stanley Hudson",
      options: ["Stanley Hudson", "Michael Scott", "Kevin Malone", "Creed Bratton"],
      difficulty: 3,
      tier: "Dunderpedia",
      note: "Stanley's priorities become very clear."
    },
    {
      id: "trout",
      quote: "Close your mouth, sweetie. You look like a trout.",
      answer: "Phyllis Vance",
      options: ["Phyllis Vance", "Angela Martin", "Pam Beesly", "Meredith Palmer"],
      difficulty: 4,
      tier: "Deep cut",
      note: "Phyllis delivers some unwanted workplace feedback."
    },
    {
      id: "paperwork",
      quote: "It's a lot to process — paperwork-wise.",
      answer: "Oscar Martinez",
      options: ["Oscar Martinez", "Michael Scott", "Dwight Schrute", "Angela Martin"],
      difficulty: 4,
      tier: "Deep cut",
      note: "Oscar gives paperwork his full attention."
    },
    {
      id: "underdog",
      quote: "There's something about an underdog that really inspires the unexceptional.",
      answer: "Robert California",
      options: ["Robert California", "Michael Scott", "David Wallace", "Deangelo Vickers"],
      difficulty: 5,
      tier: "Final boss",
      note: "A late-series line from the man who called himself a life coach."
    }
  ];

  if (typeof module !== "undefined" && module.exports) {
    module.exports = questions;
  }

  root.OFFICE_QUIZ_QUESTIONS = questions;
})(typeof globalThis !== "undefined" ? globalThis : this);
