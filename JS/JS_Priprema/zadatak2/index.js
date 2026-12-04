const pravokutnik = document.querySelector(".boja");
const btn = document.querySelector("button");
const resultParagraf = document.querySelector(".rezultat");

pravokutnik.style.backgroundColor = "red";
let gameState = "idle";
let startTime = 0;
let endTime = 0;
let timeout = null;

btn.addEventListener("click", function () {
  gameState = "waiting";
  pravokutnik.style.backgroundColor = "red";
  resultParagraf.style.display = "none";
  btn.disabled = true;
  let startsIn = Math.floor(Math.random() * 4 + 2);
  timeout = setTimeout(() => {
    gameState = "ready";
    startTime = performance.now();
    pravokutnik.style.backgroundColor = "green";
  }, startsIn * 1000);
});

document.addEventListener("mousedown", function () {
  if (gameState === "idle") {
    return;
  }
  if (gameState === "waiting") {
    resultParagraf.textContent = "prerano";
    pravokutnik.style.backgroundColor = "red";
  }
  if (gameState === "ready") {
    endTime = performance.now();
    let result = Math.round(endTime - startTime);
    resultParagraf.textContent = result + " ms";
  }

  resultParagraf.style.display = "inline-block";
  btn.disabled = false;
  clearTimeout(timeout);
});
