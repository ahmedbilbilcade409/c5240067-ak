// Wildlife Quiz Adventure - Meets project requirements: DOM, events, validation, data, responsive

// All questions: region, difficulty, question, 4 options, correct index (0-3), hint
var allQuestions = [
  { region: "jungle", difficulty: "easy", question: "What big cat lives in the jungle and has orange fur with black stripes?", options: ["Lion", "Tiger", "Leopard", "Cheetah"], correct: 1, hint: "It is the largest wild cat and loves water." },
  { region: "jungle", difficulty: "easy", question: "Which animal has a long trunk and big ears?", options: ["Rhino", "Hippo", "Elephant", "Buffalo"], correct: 2, hint: "It uses its nose to grab food and spray water." },
  { region: "jungle", difficulty: "easy", question: "What colorful bird can copy human speech?", options: ["Eagle", "Parrot", "Crow", "Owl"], correct: 1, hint: "Many people keep this bird as a pet." },
  { region: "jungle", difficulty: "easy", question: "Which animal swings from tree to tree?", options: ["Bear", "Monkey", "Fox", "Deer"], correct: 1, hint: "It has a long tail and loves bananas." },
  { region: "jungle", difficulty: "easy", question: "What reptile has a long body and can squeeze its prey?", options: ["Crocodile", "Lizard", "Snake", "Turtle"], correct: 2, hint: "Some have no legs and slither on the ground." },
  { region: "jungle", difficulty: "medium", question: "What is the largest ape that lives in the jungle?", options: ["Chimpanzee", "Orangutan", "Gorilla", "Baboon"], correct: 2, hint: "They live in family groups led by a silverback." },
  { region: "jungle", difficulty: "medium", question: "Which animal has a sticky tongue to catch insects?", options: ["Frog", "Snake", "Bird", "Lizard"], correct: 0, hint: "It lives near water and can jump very far." },
  { region: "jungle", difficulty: "medium", question: "What slow animal hangs upside down from trees?", options: ["Bat", "Sloth", "Koala", "Opossum"], correct: 1, hint: "It moves very slowly and has long claws." },
  { region: "jungle", difficulty: "medium", question: "Which big cat has spots and is a great climber?", options: ["Tiger", "Lion", "Leopard", "Jaguar"], correct: 2, hint: "It often drags its prey up into trees." },
  { region: "jungle", difficulty: "medium", question: "What animal has a horn on its nose and thick skin?", options: ["Elephant", "Rhino", "Hippo", "Buffalo"], correct: 1, hint: "Its name means 'nose horn' in Greek." },
  { region: "jungle", difficulty: "hard", question: "Which primate is known for using tools like sticks to get termites?", options: ["Orangutan", "Gorilla", "Chimpanzee", "Lemur"], correct: 2, hint: "They are our closest living relatives." },
  { region: "jungle", difficulty: "hard", question: "What is the world's largest snake by weight?", options: ["Python", "Anaconda", "Cobra", "Boa"], correct: 1, hint: "It lives in South American rainforests and rivers." },
  { region: "jungle", difficulty: "hard", question: "Which frog is brightly colored to warn predators it is poisonous?", options: ["Bullfrog", "Tree frog", "Poison dart frog", "Toad"], correct: 2, hint: "Indigenous people used its poison on darts." },
  { region: "jungle", difficulty: "hard", question: "What bird has a large colorful beak used to eat fruit?", options: ["Eagle", "Toucan", "Parrot", "Hornbill"], correct: 1, hint: "Its beak is light but looks very heavy." },
  { region: "jungle", difficulty: "hard", question: "Which big cat is the best swimmer and often hunts in water?", options: ["Lion", "Leopard", "Jaguar", "Tiger"], correct: 2, hint: "It is the largest cat in the Americas." },
  { region: "desert", difficulty: "easy", question: "What animal has one or two humps and lives in the desert?", options: ["Horse", "Camel", "Donkey", "Zebra"], correct: 1, hint: "It can go a long time without water." },
  { region: "desert", difficulty: "easy", question: "Which animal has a hard shell and can hide inside it?", options: ["Lizard", "Snake", "Tortoise", "Frog"], correct: 2, hint: "It walks very slowly on four legs." },
  { region: "desert", difficulty: "easy", question: "What animal hops on two legs and has a pouch?", options: ["Rabbit", "Kangaroo", "Deer", "Fox"], correct: 1, hint: "Baby ones are called joeys." },
  { region: "desert", difficulty: "easy", question: "Which bird cannot fly and is the largest bird?", options: ["Penguin", "Ostrich", "Emu", "Turkey"], correct: 1, hint: "It has long legs and runs very fast." },
  { region: "desert", difficulty: "easy", question: "What small animal has spines on its back?", options: ["Mouse", "Hedgehog", "Rabbit", "Squirrel"], correct: 1, hint: "When scared it rolls into a ball." },
  { region: "desert", difficulty: "medium", question: "Which reptile can change color to blend in?", options: ["Snake", "Tortoise", "Chameleon", "Iguana"], correct: 2, hint: "It has eyes that move independently." },
  { region: "desert", difficulty: "medium", question: "What animal is known as the 'ship of the desert'?", options: ["Horse", "Camel", "Donkey", "Llama"], correct: 1, hint: "People use it to travel across sand." },
  { region: "desert", difficulty: "medium", question: "Which snake shakes its tail to make a rattling sound?", options: ["Cobra", "Rattlesnake", "Python", "Viper"], correct: 1, hint: "The sound warns enemies to stay away." },
  { region: "desert", difficulty: "medium", question: "What small fox has big ears to stay cool?", options: ["Red fox", "Fennec fox", "Arctic fox", "Gray fox"], correct: 1, hint: "It is the smallest fox and lives in North Africa." },
  { region: "desert", difficulty: "medium", question: "Which lizard can run on two legs and has a frill?", options: ["Gecko", "Frilled lizard", "Iguana", "Chameleon"], correct: 1, hint: "It opens a collar around its neck when scared." },
  { region: "desert", difficulty: "hard", question: "What mammal can survive without drinking water, getting it from food?", options: ["Camel", "Kangaroo rat", "Fennec fox", "Jerboa"], correct: 1, hint: "It is a small rodent that hops." },
  { region: "desert", difficulty: "hard", question: "Which bird is a fast runner and hunts snakes in the desert?", options: ["Eagle", "Roadrunner", "Vulture", "Hawk"], correct: 1, hint: "A cartoon character was named after it." },
  { region: "desert", difficulty: "hard", question: "What lizard shoots blood from its eyes to scare predators?", options: ["Iguana", "Horned lizard", "Gila monster", "Chameleon"], correct: 1, hint: "It has horns on its head." },
  { region: "desert", difficulty: "hard", question: "Which is the only venomous lizard in the United States?", options: ["Komodo dragon", "Gila monster", "Monitor lizard", "Iguana"], correct: 1, hint: "It has orange and black bumpy skin." },
  { region: "desert", difficulty: "hard", question: "What desert animal stores fat in its tail?", options: ["Fox", "Lizard", "Scorpion", "Kangaroo rat"], correct: 1, hint: "Some are called 'fat-tailed' and live in dry areas." }
];

// Game state
var currentQuestions = [];
var currentIndex = 0;
var score = 0;
var hintUsed = false;
var skipUsed = false;
var answered = false;
var playerName = "";

// localStorage key for high scores
var STORAGE_KEY = "wildlifeQuizHighScores";

// DOM elements
var startScreen = document.getElementById("start-screen");
var quizScreen = document.getElementById("quiz-screen");
var resultScreen = document.getElementById("result-screen");
var howToPlayScreen = document.getElementById("how-to-play-screen");
var highScoresScreen = document.getElementById("high-scores-screen");
var startForm = document.getElementById("start-form");
var playerNameInput = document.getElementById("player-name");
var nameError = document.getElementById("name-error");
var regionSelect = document.getElementById("region");
var difficultySelect = document.getElementById("difficulty");
var questionText = document.getElementById("question-text");
var answersDiv = document.getElementById("answers");
var progressText = document.getElementById("progress-text");
var progressFill = document.getElementById("progress-fill");
var hintBtn = document.getElementById("hint-btn");
var skipBtn = document.getElementById("skip-btn");
var hintText = document.getElementById("hint-text");
var feedbackEl = document.getElementById("feedback");
var nextBtn = document.getElementById("next-btn");
var scoreText = document.getElementById("score-text");
var playAgainBtn = document.getElementById("play-again-btn");
var highScoresList = document.getElementById("high-scores-list");
var navHome = document.getElementById("nav-home");
var navHowToPlay = document.getElementById("nav-how-to-play");
var navHighScores = document.getElementById("nav-high-scores");
var footerYear = document.getElementById("footer-year");

// Set footer year dynamically (DOM manipulation)
if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}

// ----- Form validation -----
function validateName(value) {
  var trimmed = value.trim();
  if (trimmed.length === 0) {
    return "Name is required.";
  }
  if (trimmed.length < 2) {
    return "Name must be at least 2 characters.";
  }
  if (trimmed.length > 30) {
    return "Name must be at most 30 characters.";
  }
  return "";
}

function showNameError(message) {
  nameError.textContent = message;
  nameError.classList.remove("hidden");
  playerNameInput.classList.add("error");
}

function clearNameError() {
  nameError.textContent = "";
  nameError.classList.add("hidden");
  playerNameInput.classList.remove("error");
}

// ----- Navigation: show section and update active link -----
function showSection(sectionId) {
  startScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  howToPlayScreen.classList.add("hidden");
  highScoresScreen.classList.add("hidden");
  navHome.classList.remove("active");
  navHowToPlay.classList.remove("active");
  navHighScores.classList.remove("active");

  var section = document.getElementById(sectionId);
  if (section) section.classList.remove("hidden");

  if (sectionId === "start-screen") navHome.classList.add("active");
  if (sectionId === "how-to-play-screen") navHowToPlay.classList.add("active");
  if (sectionId === "high-scores-screen") navHighScores.classList.add("active");
}

// ----- High scores: read from localStorage, add, sort, display -----
function getHighScores() {
  var data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

function saveHighScore(name, scoreValue, total, region, difficulty) {
  var scores = getHighScores();
  scores.push({
    name: name,
    score: scoreValue,
    total: total,
    region: region,
    difficulty: difficulty,
    date: new Date().toISOString()
  });
  scores.sort(function (a, b) {
    var rateA = a.total > 0 ? a.score / a.total : 0;
    var rateB = b.total > 0 ? b.score / b.total : 0;
    if (rateB !== rateA) return rateB - rateA;
    return b.score - a.score;
  });
  scores = scores.slice(0, 20);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
}

function renderHighScores() {
  var scores = getHighScores();
  highScoresList.innerHTML = "";
  if (scores.length === 0) {
    var li = document.createElement("li");
    li.className = "empty-msg";
    li.textContent = "No high scores yet. Play the quiz to add one!";
    highScoresList.appendChild(li);
    return;
  }
  for (var i = 0; i < scores.length; i++) {
    var li = document.createElement("li");
    var nameSpan = document.createElement("span");
    nameSpan.className = "score-name";
    nameSpan.textContent = scores[i].name;
    var detailSpan = document.createElement("span");
    detailSpan.className = "score-detail";
    detailSpan.textContent = scores[i].score + "/" + scores[i].total + " (" + scores[i].region + ", " + scores[i].difficulty + ")";
    li.appendChild(nameSpan);
    li.appendChild(detailSpan);
    highScoresList.appendChild(li);
  }
}

// ----- Quiz logic -----
function getQuestionsForLevel() {
  var region = regionSelect.value;
  var difficulty = difficultySelect.value;
  var filtered = [];
  for (var i = 0; i < allQuestions.length; i++) {
    if (allQuestions[i].region === region && allQuestions[i].difficulty === difficulty) {
      filtered.push(allQuestions[i]);
    }
  }
  if (filtered.length < 5) {
    for (var j = 0; j < allQuestions.length && filtered.length < 5; j++) {
      if (allQuestions[j].region === region && filtered.indexOf(allQuestions[j]) === -1) {
        filtered.push(allQuestions[j]);
      }
    }
  }
  for (var k = filtered.length - 1; k > 0; k--) {
    var rand = Math.floor(Math.random() * (k + 1));
    var temp = filtered[k];
    filtered[k] = filtered[rand];
    filtered[rand] = temp;
  }
  return filtered.slice(0, 5);
}

function startQuiz() {
  var nameVal = playerNameInput.value.trim();
  var err = validateName(nameVal);
  if (err) {
    showNameError(err);
    return;
  }
  clearNameError();
  playerName = nameVal;

  currentQuestions = getQuestionsForLevel();
  if (currentQuestions.length === 0) {
    alert("No questions for this level. Try another region or difficulty.");
    return;
  }
  currentIndex = 0;
  score = 0;
  hintUsed = false;
  skipUsed = false;
  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  howToPlayScreen.classList.add("hidden");
  highScoresScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  hintBtn.disabled = false;
  skipBtn.disabled = false;
  showQuestion();
}

function showQuestion() {
  answered = false;
  hintText.classList.add("hidden");
  hintText.textContent = "";
  feedbackEl.classList.add("hidden");
  feedbackEl.className = "feedback hidden";
  nextBtn.classList.add("hidden");

  var q = currentQuestions[currentIndex];
  var total = currentQuestions.length;
  progressText.textContent = "Question " + (currentIndex + 1) + " of " + total;
  questionText.textContent = q.question;

  // Update progress bar (DOM style manipulation)
  var percent = total > 0 ? ((currentIndex + 1) / total) * 100 : 0;
  progressFill.style.width = percent + "%";

  answersDiv.innerHTML = "";
  for (var i = 0; i < q.options.length; i++) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = q.options[i];
    btn.dataset.index = i;
    btn.addEventListener("click", function () { handleAnswer(parseInt(this.dataset.index, 10)); });
    answersDiv.appendChild(btn);
  }
}

function handleAnswer(clickedIndex) {
  if (answered) return;
  answered = true;

  var q = currentQuestions[currentIndex];
  var buttons = answersDiv.querySelectorAll("button");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
    if (parseInt(buttons[i].dataset.index, 10) === q.correct) {
      buttons[i].classList.add("correct");
    } else if (parseInt(buttons[i].dataset.index, 10) === clickedIndex && clickedIndex !== q.correct) {
      buttons[i].classList.add("wrong");
    }
  }

  if (clickedIndex === q.correct) {
    score = score + 1;
    feedbackEl.textContent = "Correct!";
    feedbackEl.className = "feedback correct";
  } else {
    feedbackEl.textContent = "Wrong! The correct answer was: " + q.options[q.correct];
    feedbackEl.className = "feedback wrong";
  }
  feedbackEl.classList.remove("hidden");
  nextBtn.classList.remove("hidden");
}

function useHint() {
  if (hintUsed) return;
  hintUsed = true;
  hintBtn.disabled = true;
  var q = currentQuestions[currentIndex];
  hintText.textContent = "Hint: " + q.hint;
  hintText.classList.remove("hidden");
}

function skipQuestion() {
  if (skipUsed) return;
  skipUsed = true;
  skipBtn.disabled = true;
  if (!answered) {
    answered = true;
    var q = currentQuestions[currentIndex];
    var buttons = answersDiv.querySelectorAll("button");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].disabled = true;
      if (parseInt(buttons[i].dataset.index, 10) === q.correct) {
        buttons[i].classList.add("correct");
      }
    }
    feedbackEl.textContent = "Skipped! The correct answer was: " + q.options[q.correct];
    feedbackEl.className = "feedback wrong";
    feedbackEl.classList.remove("hidden");
    nextBtn.classList.remove("hidden");
  }
}

function nextQuestion() {
  currentIndex = currentIndex + 1;
  if (currentIndex >= currentQuestions.length) {
    showResult();
  } else {
    showQuestion();
  }
}

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  var total = currentQuestions.length;
  scoreText.textContent = "Well done, " + playerName + "! You got " + score + " out of " + total + " correct. Great job on your wildlife adventure.";
  saveHighScore(playerName, score, total, regionSelect.value, difficultySelect.value);
}

function playAgain() {
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
  showSection("start-screen");
}

// ----- Event listeners -----
// Form submit - validate and start quiz
startForm.addEventListener("submit", function (e) {
  e.preventDefault();
  startQuiz();
});

// keyup - live validation on name input
playerNameInput.addEventListener("keyup", function () {
  var err = validateName(this.value);
  if (err) {
    showNameError(err);
  } else {
    clearNameError();
  }
});

// change - optional: update UI when region/difficulty changes (e.g. show description)
regionSelect.addEventListener("change", function () {
  clearNameError();
});

difficultySelect.addEventListener("change", function () {
  clearNameError();
});

// Quiz buttons
hintBtn.addEventListener("click", useHint);
skipBtn.addEventListener("click", skipQuestion);
nextBtn.addEventListener("click", nextQuestion);
playAgainBtn.addEventListener("click", playAgain);

// Navigation
navHome.addEventListener("click", function (e) {
  e.preventDefault();
  showSection("start-screen");
});

navHowToPlay.addEventListener("click", function (e) {
  e.preventDefault();
  showSection("how-to-play-screen");
});

navHighScores.addEventListener("click", function (e) {
  e.preventDefault();
  renderHighScores();
  showSection("high-scores-screen");
});

document.getElementById("back-from-how").addEventListener("click", function (e) {
  e.preventDefault();
  showSection("start-screen");
});

document.getElementById("back-from-scores").addEventListener("click", function (e) {
  e.preventDefault();
  showSection("start-screen");
});
