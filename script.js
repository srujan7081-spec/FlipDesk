const cardForm = document.getElementById("cardForm");
const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");
const flashcard = document.getElementById("flashcard");
const cardFront = document.getElementById("cardFront");
const cardBack = document.getElementById("cardBack");
const cardCounter = document.getElementById("cardCounter");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const flipBtn = document.getElementById("flipBtn");
const deleteBtn = document.getElementById("deleteBtn");

let cards = JSON.parse(localStorage.getItem("flipdeck_cards")) || [
  {
    q: "What does HTML stand for?",
    a: "HyperText Markup Language",
  },
  {
    q: "Which API lets you save data in the browser permanently?",
    a: "localStorage API",
  },
  {
    q: "Which CSS property creates a 3D flip effect?",
    a: "transform: rotateY(180deg) with backface-visibility: hidden",
  },
];

let currentIndex = 0;

function saveCards() {
  localStorage.setItem("flipdeck_cards", JSON.stringify(cards));
}

function renderCard() {
  flashcard.classList.remove("is-flipped");

  if (cards.length === 0) {
    cardCounter.innerText = "Card 0 of 0";
    cardFront.innerText = "No flashcards yet. Add one above!";
    cardBack.innerText = "Answers will appear here.";
    deleteBtn.disabled = true;
    return;
  }

  deleteBtn.disabled = false;
  if (currentIndex >= cards.length) currentIndex = cards.length - 1;
  if (currentIndex < 0) currentIndex = 0;

  cardCounter.innerText = `Card ${currentIndex + 1} of ${cards.length}`;
  cardFront.innerText = cards[currentIndex].q;
  cardBack.innerText = cards[currentIndex].a;
}

flashcard.addEventListener("click", () => {
  if (cards.length > 0) flashcard.classList.toggle("is-flipped");
});

flipBtn.addEventListener("click", () => {
  if (cards.length > 0) flashcard.classList.toggle("is-flipped");
});

prevBtn.addEventListener("click", () => {
  if (cards.length === 0) return;
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;
  renderCard();
});

nextBtn.addEventListener("click", () => {
  if (cards.length === 0) return;
  currentIndex = (currentIndex + 1) % cards.length;
  renderCard();
});

deleteBtn.addEventListener("click", () => {
  if (cards.length === 0) return;
  cards.splice(currentIndex, 1);
  saveCards();
  renderCard();
});

cardForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = questionInput.value.trim();
  const a = answerInput.value.trim();
  if (!q || !a) return;

  cards.push({ q, a });
  currentIndex = cards.length - 1;
  questionInput.value = "";
  answerInput.value = "";
  saveCards();
  renderCard();
});

renderCard();