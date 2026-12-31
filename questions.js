(function (root) {
  const questions = [
    {
      id: "beyonce",
      quote: "I am Beyoncé, always.",
      answer: "Michael Scott",
      options: ["Dwight Schrute", "Michael Scott", "Jim Halpert", "Andy Bernard"],
      difficulty: 1,
      tier: "Warm-up",
      note: "Michael settles a celebrity comparison with characteristic confidence."
    },
    {
      id: "bears",
      quote: "Fact: Bears eat beets. Bears. Beets. Battlestar Galactica.",
      answer: "Jim Halpert",
      options: ["Dwight Schrute", "Jim Halpert", "Michael Scott", "Kevin Malone"],
      difficulty: 1,
      tier: "Warm-up",
      note: "Jim says it while delivering his Dwight impression in “Product Recall”."
    },
    {
      id: "stitious",
      quote: "I'm not superstitious, but I am a little stitious.",
      answer: "Michael Scott",
      options: ["Dwight Schrute", "Stanley Hudson", "Michael Scott", "Pam Beesly"],
      difficulty: 1,
      tier: "Warm-up",
      note: "A classic piece of Michael Scott logic."
    },
    {
      id: "bankruptcy",
      quote: "I declare bankruptcy!",
      answer: "Michael Scott",
      options: ["David Wallace", "Dwight Schrute", "Jim Halpert", "Michael Scott"],
      difficulty: 1,
      tier: "Warm-up",
      note: "Michael's solution to the branch's money problems in “Cashier”."
    },
    {
      id: "identity-theft",
      quote: "Identity theft is not a joke, Jim! Millions of families suffered every year.",
      answer: "Dwight Schrute",
      options: ["Michael Scott", "Toby Flenderson", "Dwight Schrute", "Jim Halpert"],
      difficulty: 2,
      tier: "Office familiar",
      note: "Dwight takes identity theft extremely seriously."
    },
    {
      id: "chilis",
      quote: "I feel God in this Chili's tonight.",
      answer: "Pam Beesly",
      options: ["Angela Martin", "Pam Beesly", "Phyllis Vance", "Meredith Palmer"],
      difficulty: 2,
      tier: "Office familiar",
      note: "Pam says it at The Dundies."
    },
    {
      id: "gretzky",
      quote: "You miss 100% of the shots you don't take. — Wayne Gretzky",
      answer: "Michael Scott",
      options: ["Jim Halpert", "Dwight Schrute", "Michael Scott", "Andy Bernard"],
      difficulty: 2,
      tier: "Office familiar",
      note: "Michael shares some hockey wisdom of questionable origin."
    },
    {
      id: "feared-loved",
      quote: "Would I rather be feared or loved? Easy. Both. I want people to be afraid of how much they love me.",
      answer: "Michael Scott",
      options: ["Dwight Schrute", "Michael Scott", "Jim Halpert", "Stanley Hudson"],
      difficulty: 2,
      tier: "Office familiar",
      note: "Michael explains his leadership philosophy in “The Fight”."
    },
    {
      id: "ashton-kutcher",
      quote: "Nope, it's not Ashton Kutcher! It's Kevin Malone! Equally handsome, equally smart.",
      answer: "Kevin Malone",
      options: ["Creed Bratton", "Jim Halpert", "Kevin Malone", "Dwight Schrute"],
      difficulty: 3,
      tier: "Dunderpedia",
      note: "Kevin debuts a very familiar new look."
    },
    {
      id: "cake",
      quote: "If I don't have some cake soon, I might die.",
      answer: "Stanley Hudson",
      options: ["Michael Scott", "Kevin Malone", "Stanley Hudson", "Creed Bratton"],
      difficulty: 3,
      tier: "Dunderpedia",
      note: "Stanley's priorities become very clear."
    },
    {
      id: "justice-beaver",
      quote: "Who is Justice Beaver?",
      answer: "Dwight Schrute",
      options: ["Michael Scott", "Jim Halpert", "Andy Bernard", "Dwight Schrute"],
      difficulty: 3,
      tier: "Dunderpedia",
      note: "Dwight asks a very important question in “Todd Packer”."
    },
    {
      id: "creed-steals",
      quote: "Nobody steals from Creed Bratton and gets away with it.",
      answer: "Creed Bratton",
      options: ["Creed Bratton", "Michael Scott", "Stanley Hudson", "Oscar Martinez"],
      difficulty: 3,
      tier: "Dunderpedia",
      note: "A warning from the office's most mysterious employee."
    },
    {
      id: "trout",
      quote: "Close your mouth, sweetie. You look like a trout.",
      answer: "Phyllis Vance",
      options: ["Angela Martin", "Phyllis Vance", "Pam Beesly", "Meredith Palmer"],
      difficulty: 4,
      tier: "Deep cut",
      note: "Phyllis delivers some unwanted workplace feedback."
    },
    {
      id: "paperwork",
      quote: "It's a lot to process — paperwork-wise.",
      answer: "Oscar Martinez",
      options: ["Michael Scott", "Oscar Martinez", "Dwight Schrute", "Angela Martin"],
      difficulty: 4,
      tier: "Deep cut",
      note: "Oscar gives paperwork his full attention."
    },
    {
      id: "kevin-words",
      quote: "So me think: why waste time, say lot word when few word do trick?",
      answer: "Kevin Malone",
      options: ["Creed Bratton", "Oscar Martinez", "Dwight Schrute", "Kevin Malone"],
      difficulty: 4,
      tier: "Deep cut",
      note: "Kevin explains his mechanic's communication style in “The Incentive”."
    },
    {
      id: "pam-hates",
      quote: "I hate the idea that someone out there hates me. I even hate thinking that Al-Qaeda hates me.",
      answer: "Pam Beesly",
      options: ["Jan Levinson", "Kelly Kapoor", "Pam Beesly", "Angela Martin"],
      difficulty: 4,
      tier: "Deep cut",
      note: "Pam shares a talking-head worry in “Lecture Circuit: Part 1”."
    },
    {
      id: "underdog",
      quote: "There's something about an underdog that really inspires the unexceptional.",
      answer: "Robert California",
      options: ["Michael Scott", "David Wallace", "Robert California", "Deangelo Vickers"],
      difficulty: 5,
      tier: "Final boss",
      note: "A late-series line from the man who called himself a life coach."
    },
    {
      id: "andy-carpenter",
      quote: "I'm always thinking one step ahead, like a carpenter that makes stairs.",
      answer: "Andy Bernard",
      options: ["Andy Bernard", "Michael Scott", "Dwight Schrute", "Jim Halpert"],
      difficulty: 5,
      tier: "Final boss",
      note: "Andy shares his unique approach to carpentry and strategy."
    },
    {
      id: "jan-reasons",
      quote: "There are always a million reasons not to do something.",
      answer: "Jan Levinson",
      options: ["Pam Beesly", "Jan Levinson", "Phyllis Vance", "Angela Martin"],
      difficulty: 5,
      tier: "Final boss",
      note: "Jan gives corporate optimism a reality check."
    },
    {
      id: "creed-leader",
      quote: "You have more fun as a follower, but you make more money as a leader.",
      answer: "Creed Bratton",
      options: ["Michael Scott", "Robert California", "Bob Vance", "Creed Bratton"],
      difficulty: 5,
      tier: "Final boss",
      note: "Creed shares his cult experience in “Fun Run”."
    }
  ];

  if (typeof module !== "undefined" && module.exports) {
    module.exports = questions;
  }

  root.OFFICE_QUIZ_QUESTIONS = questions;
})(typeof globalThis !== "undefined" ? globalThis : this);
