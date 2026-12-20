const answerButtons = document.querySelectorAll(".answer");
const feedback = document.getElementById("feedback");

answerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const isCorrect = button.dataset.correct === "true";

    // Richtige Antwort finden, um sie anzuzeigen
    const correctButton = document.querySelector('.answer[data-correct="true"]');

    if (isCorrect) {
      feedback.textContent = "Richtig! 🎉";
      button.classList.add("correct");
    } else {
      feedback.textContent = "Leider falsch. Richtig ist: " + correctButton.textContent;
      button.classList.add("wrong");
      correctButton.classList.add("correct");
    }

    // Nach einer Antwort keine weiteren Klicks zulassen
    answerButtons.forEach((b) => (b.disabled = true));
  });
});