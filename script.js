(() => {


// ===== Einstellungen =====
// Stefan? :)
const NEWSLETTER_ENDPOINT =
  "https://fragdenstaat.de/newsletter/update/40c3-quiz/subscribe-ajax/";





// ===== Fragen =====
// correct = Liste der richtigen Positionen (0 = erste Antwort)
// multiple: true = Mehrfachauswahl

const questions = [
  {
    question: "Wie viele Anfragen wurden über FragDenStaat seit der Gründung gestellt?",
    answers: ["1.502", "389.465", "604.234"],
    correct: [2],
  },
  {
    question: "Wann wurde FragDenStaat gegründet?",
    answers: ["2011", "2020", "2006"],
    correct: [0],
  },
  {
    question: "Wofür steht IFG?",
    answers: ["Ich find gut", "Informationsfreiheitsgesetz", "Internetfediversegrundlagen"],
    correct: [1],
  },
  {
    question:
      "Wie viele Belege gibt es dafür, dass durch Anfragen nach dem Informationsfreiheitsgesetz kritische Infrastruktur gefährdet war?",
    answers: ["0", "1.000", "56"],
    correct: [0],
  },
  {
    question: "Was kannst du machen, um das IFG zu retten?",
    answers: [
      "Abgeordneten schreiben",
      "Inhalte teilen",
      "Spenden",
      "IFG-Anfragen stellen",
      "Petition unterschreiben",
      "Argumentationsleitfaden lesen",
      "Druck machen",
    ],
    correct: [0, 1, 2, 3, 4, 5, 6],
    multiple: true,
  },
];





const startBox = document.getElementById("start-box");
const startButton = document.getElementById("start-button");
const questionBox = document.getElementById("question-box");
const progressEl = document.getElementById("progress");
const questionEl = document.getElementById("question");
const hintEl = document.getElementById("hint");
const answersEl = document.getElementById("answers");
const checkButton = document.getElementById("check-button");
const feedbackEl = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");
const resultBox = document.getElementById("result-box");
const resultEl = document.getElementById("result");
const resultMessageEl = document.getElementById("result-message");
const signupForm = document.getElementById("signup-form");
const emailInput = document.getElementById("email");
const newsletterInput = document.getElementById("newsletter");
const thanksBox = document.getElementById("thanks-box");
const submitButton = document.getElementById("submit-button");
const formErrorEl = document.getElementById("form-error");

let currentIndex = 0;
let score = 0;

function showQuestion() {
  const q = questions[currentIndex];
showResult
  progressEl.textContent = `Frage ${currentIndex + 1} von ${questions.length}`;
  questionEl.textContent = q.question;
  hintEl.textContent = q.multiple ? "Mehrere Antworten möglich" : "";
  feedbackEl.textContent = "";
  answersEl.innerHTML = "";
  nextButton.hidden = true;
  checkButton.hidden = !q.multiple; // Prüfen-Button nur bei Mehrfachauswahl

  q.answers.forEach((text, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = text;
    button.addEventListener("click", () => {
      if (q.multiple) {
        button.classList.toggle("selected"); // an- und abwählen
      } else {
        checkAnswer([index]); // Einfachauswahl: sofort prüfen
      }
    });
    answersEl.appendChild(button);
  });
}

function checkAnswer(selected) {
  const q = questions[currentIndex];
  const buttons = answersEl.querySelectorAll(".answer");

  buttons.forEach((b) => (b.disabled = true));
  checkButton.hidden = true;

  // Richtige grün, falsch gewählte rot
  buttons.forEach((b, index) => {
    if (q.correct.includes(index)) {
      b.classList.add("correct");
    } else if (selected.includes(index)) {
      b.classList.add("wrong");
    }
  });

  const anyWrong = selected.some((i) => !q.correct.includes(i));
  const allFound = q.correct.every((i) => selected.includes(i));

  if (anyWrong) {
    const correctTexts = q.correct.map((i) => q.answers[i]).join(", ");
    feedbackEl.textContent = "Leider falsch. Richtig ist: " + correctTexts;
  } else {
    score++;
    feedbackEl.textContent = allFound
      ? "Richtig! 🎉"
      : "Richtig! 🎉 Und übrigens: Alle Antworten stimmen!";
  }

  const isLastQuestion = currentIndex === questions.length - 1;
  nextButton.textContent = isLastQuestion ? "Zur Auswertung" : "Weiter";
  nextButton.hidden = false;
}

function showResult() {
  questionBox.hidden = true;
  resultBox.hidden = false;
  resultEl.textContent = `Du hast ${score} von ${questions.length} Fragen richtig.`;

  if (score === questions.length) {
    resultMessageEl.textContent = "Wow, alles richtig! 🏆";
  } else {
    resultMessageEl.textContent = "Aber wir finden: Dabei sein zählt!";
  }
}




checkButton.addEventListener("click", () => {
  const buttons = answersEl.querySelectorAll(".answer");
  const selected = [];
  buttons.forEach((b, index) => {
    if (b.classList.contains("selected")) selected.push(index);
  });

  if (selected.length === 0) {
    feedbackEl.textContent = "Bitte wähle mindestens eine Antwort.";
    return;
  }
  checkAnswer(selected);
});

nextButton.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});


async function sendSignup(email, wantsNewsletter) {
  const data = new URLSearchParams({
    email: email,
    test: "7", 
    data: new URLSearchParams({
      newsletter: wantsNewsletter ? "1" : "",
      terms: "1", // Teilnahmebedingungen + Volljährigkeit bestätigt
    }).toString(),
  });

  const response = await fetch(NEWSLETTER_ENDPOINT, {
    method: "POST",
    mode: "cors",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "x-requested-with": "XMLHttpRequest",
    },
    body: data,
  });

  if (!response.ok) {
    throw new Error("Server antwortet mit Status " + response.status);
  }
}





signupForm.addEventListener("submit", async (event) => {
  event.preventDefault(); 

  submitButton.disabled = true;
  submitButton.textContent = "Wird gesendet …";
  formErrorEl.textContent = "";

  try {
    await sendSignup(emailInput.value, newsletterInput.checked);
    resultBox.hidden = true;
    thanksBox.hidden = false;
  } catch (error) {
    console.error(error);
    formErrorEl.textContent =
      "Das hat leider nicht geklappt. Bitte versuch es gleich nochml.";
    submitButton.disabled = false;
    submitButton.textContent = "Teilnehmen";
  }
});


// ===== Start-Animation =====
const startTitle = document.getElementById("start-title");
const words = startTitle.textContent.split(" ");
startTitle.textContent = "";

words.forEach((word, index) => {
  const span = document.createElement("span");
  span.className = "word";
  span.textContent = word;
  span.style.animationDelay = `${index * 0.25}s`;
  startTitle.appendChild(span);
  startTitle.append(" ");
});

// Button erscheint nach dem letzten Wort
startButton.style.animationDelay = `${words.length * 0.25 + 0.2}s`;





// ===== Start =====
startButton.addEventListener("click", () => {
  startBox.hidden = true;
  questionBox.hidden = false;
  showQuestion();
});


})();