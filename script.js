const heartLayer = document.querySelector(".hearts");
const sparkleLayer = document.querySelector(".sparkles");
const response = document.querySelector("#response");
const yesButton = document.querySelector("#yes-button");
const noButton = document.querySelector("#no-button");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function addDecoration(layer, className, count, configure) {
  if (reducedMotion.matches) return;

  for (let index = 0; index < count; index += 1) {
    const element = document.createElement("span");
    element.className = className;
    configure(element, index);
    layer.append(element);
  }
}

addDecoration(sparkleLayer, "sparkle", 42, (sparkle, index) => {
  sparkle.style.left = `${(index * 47 + 13) % 100}%`;
  sparkle.style.top = `${(index * 73 + 19) % 100}%`;
  sparkle.style.setProperty("--duration", `${2.5 + (index % 5) * 0.7}s`);
  sparkle.style.setProperty("--delay", `${-(index % 7) * 0.6}s`);
});

addDecoration(heartLayer, "floating-heart", 11, (heart, index) => {
  heart.textContent = index % 3 === 0 ? "♡" : "♥";
  heart.style.left = `${(index * 29 + 7) % 100}%`;
  heart.style.setProperty("--size", `${14 + (index % 4) * 7}px`);
  heart.style.setProperty("--duration", `${13 + (index % 6) * 2}s`);
  heart.style.setProperty("--delay", `${-(index % 8) * 2.3}s`);
  heart.style.setProperty("--drift", `${(index % 2 === 0 ? 1 : -1) * (18 + index * 3)}px`);
});

yesButton.addEventListener("click", () => {
  response.textContent = "You just made my whole day! 💖 I can’t wait.";
  response.className = "response is-happy";
  yesButton.setAttribute("aria-pressed", "true");
  noButton.setAttribute("aria-pressed", "false");
});

noButton.addEventListener("click", () => {
  response.textContent = "That’s completely okay — thank you for being honest. 💜";
  response.className = "response is-kind";
  noButton.setAttribute("aria-pressed", "true");
  yesButton.setAttribute("aria-pressed", "false");
});
